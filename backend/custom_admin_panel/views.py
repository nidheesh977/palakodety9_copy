from django.shortcuts import render, get_object_or_404, redirect
from django.apps import apps
from django.http import Http404
from django.urls import reverse, reverse_lazy
from django.views.generic import ListView, CreateView, UpdateView, DeleteView
from django.contrib.auth.mixins import UserPassesTestMixin
from django.contrib.auth.views import LoginView, LogoutView
from django.utils.text import slugify
from django.forms import modelform_factory
from django import forms
from django.core.exceptions import FieldDoesNotExist

ALLOWED_MODELS = {
    'articles': ['apuroopachitralucategory', 'articlecategory', 'apuroopachitralu', 'cinekatha', 'articlesofinterest'],
    'films': ['filmcategory', 'film', 'oscar', 'filmpersonality'],
    'highlights': ['carousal', 'popularfilm', 'highlightedarticle']
}

class AdminRequiredMixin(UserPassesTestMixin):
    def test_func(self):
        return self.request.user.is_superuser

    def get_login_url(self):
        return reverse('custom_admin:login')

class CustomLoginView(LoginView):
    template_name = 'custom_admin_panel/login.html'
    
    def get_success_url(self):
        url = self.get_redirect_url()
        return url or reverse_lazy('custom_admin:dashboard')

from django.contrib.auth import logout as auth_logout

def custom_logout_view(request):
    """Function-based logout to elegantly bypass Django 5+ POST-only restrictions."""
    auth_logout(request)
    return redirect('custom_admin:login')

def get_model_or_404(app_label, model_name):
    if app_label in ALLOWED_MODELS and model_name in ALLOWED_MODELS[app_label]:
        return apps.get_model(app_label, model_name)
    raise Http404("Model not found in custom admin.")

def dashboard(request):
    if not request.user.is_superuser:
        return redirect('custom_admin:login')
    
    # Structure the data for the sidebar/dashboard
    model_data = []
    for app_label, models in ALLOWED_MODELS.items():
        app_dict = {'app_label': app_label, 'app_name': app_label.title(), 'models': []}
        for model_name in models:
            model = apps.get_model(app_label, model_name)
            app_dict['models'].append({
                'model_name': model_name,
                'verbose_name': model._meta.verbose_name.title(),
                'verbose_name_plural': model._meta.verbose_name_plural.title(),
                'count': model.objects.count(),
            })
        model_data.append(app_dict)

    context = {'model_data': model_data}
    return render(request, 'custom_admin_panel/dashboard.html', context)

class GenericListView(AdminRequiredMixin, ListView):
    template_name = 'custom_admin_panel/model_list.html'
    paginate_by = 20

    def get_queryset(self):
        model = get_model_or_404(self.kwargs['app_label'], self.kwargs['model_name'])
        self.model = model
        # order by id safely
        return model.objects.all().order_by('-id')

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['app_label'] = self.kwargs['app_label']
        context['model_name'] = self.kwargs['model_name']
        context['model_verbose_name_plural'] = self.model._meta.verbose_name_plural.title()
        
        # Include sidebar data
        context['model_data'] = dashboard(self.request).context_data['model_data'] if hasattr(dashboard(self.request), 'context_data') else get_sidebar_data()

        # Which fields to show in the list? Let's show first few important ones.
        try:
            title_field = self.model._meta.get_field('title')
            display_fields = [title_field]
        except FieldDoesNotExist:
            try:
                display_fields = [self.model._meta.get_field('personality_name')]
            except FieldDoesNotExist:
                display_fields = [self.model._meta.fields[1]]

        # Add date if exists
        try:
            display_fields.append(self.model._meta.get_field('date'))
        except FieldDoesNotExist:
            pass

        # Add title_telugu if exists
        try:
            display_fields.append(self.model._meta.get_field('title_telugu'))
        except FieldDoesNotExist:
            pass

        # Add show_highlighted if exists
        try:
            display_fields.append(self.model._meta.get_field('show_highlighted'))
        except FieldDoesNotExist:
            pass

        context['display_fields'] = display_fields
        return context

class GenericCreateView(AdminRequiredMixin, CreateView):
    template_name = 'custom_admin_panel/model_form.html'

    def get_form_class(self):
        model = get_model_or_404(self.kwargs['app_label'], self.kwargs['model_name'])
        self.model = model
        # Explicitly exclude slug since we auto-generate it
        class CustomModelForm(modelform_factory(model, exclude=['slug'])):
            def __init__(self, *args, **kwargs):
                super().__init__(*args, **kwargs)
                for field_name, field in self.fields.items():
                    if isinstance(field.widget, forms.CheckboxInput):
                        field.widget.attrs['class'] = 'form-check-input border-secondary'
                    elif isinstance(field.widget, forms.FileInput):
                        field.widget.attrs['class'] = 'form-control form-control-custom'
                    else:
                        field.widget.attrs['class'] = 'form-control form-control-custom'
        return CustomModelForm

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['app_label'] = self.kwargs['app_label']
        context['model_name'] = self.kwargs['model_name']
        context['model_verbose_name'] = self.model._meta.verbose_name.title()
        context['model_data'] = get_sidebar_data()
        context['action'] = 'Add'
        return context

    def form_valid(self, form):
        instance = form.save(commit=False)
        if hasattr(instance, 'slug') and not instance.slug:
            title_val = getattr(instance, 'title', None) or getattr(instance, 'personality_name', None)
            if title_val:
                instance.slug = slugify(title_val)
        instance.save()
        return super().form_valid(form)

    def get_success_url(self):
        return reverse('custom_admin:model_list', kwargs={'app_label': self.kwargs['app_label'], 'model_name': self.kwargs['model_name']})

class GenericUpdateView(AdminRequiredMixin, UpdateView):
    template_name = 'custom_admin_panel/model_form.html'

    def get_object(self):
        model = get_model_or_404(self.kwargs['app_label'], self.kwargs['model_name'])
        self.model = model
        return get_object_or_404(model, pk=self.kwargs['pk'])

    def get_form_class(self):
        # Exclude slug since we don't typically want users to edit auto-generated slugs
        class CustomModelForm(modelform_factory(self.model, exclude=['slug'])):
            def __init__(self, *args, **kwargs):
                super().__init__(*args, **kwargs)
                for field_name, field in self.fields.items():
                    if isinstance(field.widget, forms.CheckboxInput):
                        field.widget.attrs['class'] = 'form-check-input border-secondary'
                    elif isinstance(field.widget, forms.FileInput):
                        field.widget.attrs['class'] = 'form-control form-control-custom'
                    else:
                        field.widget.attrs['class'] = 'form-control form-control-custom'
        return CustomModelForm

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['app_label'] = self.kwargs['app_label']
        context['model_name'] = self.kwargs['model_name']
        context['model_verbose_name'] = self.model._meta.verbose_name.title()
        context['model_data'] = get_sidebar_data()
        context['action'] = 'Edit'
        context['object_pk'] = self.kwargs['pk']
        return context

    def form_valid(self, form):
        instance = form.save(commit=False)
        if hasattr(instance, 'slug'):
            title_val = getattr(instance, 'title', None) or getattr(instance, 'personality_name', None)
            if title_val:
                instance.slug = slugify(title_val)
        instance.save()
        return super().form_valid(form)

    def get_success_url(self):
        return reverse('custom_admin:model_list', kwargs={'app_label': self.kwargs['app_label'], 'model_name': self.kwargs['model_name']})

class GenericDeleteView(AdminRequiredMixin, DeleteView):
    template_name = 'custom_admin_panel/model_confirm_delete.html'

    def get_object(self):
        model = get_model_or_404(self.kwargs['app_label'], self.kwargs['model_name'])
        self.model = model
        return get_object_or_404(model, pk=self.kwargs['pk'])

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['app_label'] = self.kwargs['app_label']
        context['model_name'] = self.kwargs['model_name']
        context['model_verbose_name'] = self.model._meta.verbose_name.title()
        context['model_data'] = get_sidebar_data()
        return context

    def get_success_url(self):
        return reverse('custom_admin:model_list', kwargs={'app_label': self.kwargs['app_label'], 'model_name': self.kwargs['model_name']})

def get_sidebar_data():
    model_data = []
    for app_label, models in ALLOWED_MODELS.items():
        app_dict = {'app_label': app_label, 'app_name': app_label.title(), 'models': []}
        for model_name in models:
            model = apps.get_model(app_label, model_name)
            app_dict['models'].append({
                'model_name': model_name,
                'verbose_name': model._meta.verbose_name.title(),
                'verbose_name_plural': model._meta.verbose_name_plural.title(),
            })
        model_data.append(app_dict)
    return model_data

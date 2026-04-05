from django import template
from django.db.models.fields.files import ImageFieldFile, FileField

register = template.Library()

@register.filter
def get_obj_attr(obj, attr_name):
    """Gets an attribute of an object dynamically from a string name"""
    if hasattr(obj, attr_name):
        return getattr(obj, attr_name)
    return ""

@register.filter
def is_image(val):
    return isinstance(val, ImageFieldFile)

@register.filter
def is_boolean(val):
    return isinstance(val, bool)

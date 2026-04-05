from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
    DestroyAPIView,
)
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Film, Oscar, FilmPersonality, FilmCategory
from .serializers import FilmSerializer, OscarSerializer, FilmPersonalitySerializer, FilmCategorySerializer



class FilmListCreateAPIView(ListCreateAPIView):
    serializer_class = FilmSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'description', 'country', 'language']
    ordering_fields = ['title', 'date', 'created_at']
    ordering = ['title']

    def get_queryset(self):
        qs = Film.objects.all()
        industry = self.request.query_params.get('industry')
        if industry:
            qs = qs.filter(industry=industry)
        return qs


class FilmRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):
    queryset = Film.objects.all()
    serializer_class = FilmSerializer


class OscarListCreateAPIView(ListCreateAPIView):
    serializer_class = OscarSerializer
    queryset = Oscar.objects.all()


class OscarRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):
    queryset = Oscar.objects.all()
    serializer_class = OscarSerializer



class FilmPersonalityListCreateAPIView(ListCreateAPIView):
    serializer_class = FilmPersonalitySerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'personality_name', 'description']
    ordering_fields = ['personality_name', 'date']
    ordering = ['personality_name']
    queryset = FilmPersonality.objects.all()


class FilmPersonalityRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):

    queryset = FilmPersonality.objects.all()
    serializer_class = FilmPersonalitySerializer



class FilmCategoryListCreateAPIView(ListCreateAPIView):
    serializer_class = FilmCategorySerializer
    queryset = FilmCategory.objects.all()


from rest_framework.response import Response
from rest_framework.decorators import api_view

@api_view(['GET'])
def test_api(request):
    return Response({"message": "Hello from Django"})
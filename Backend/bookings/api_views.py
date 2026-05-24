from rest_framework import viewsets
from rest_framework.response import Response
from django.db import transaction
from rest_framework.permissions import IsAuthenticated
from .models import Booking
from .serializers import BookingSerializer
from movies.models import Movie

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    # Override creation to handle seat availability dynamically
    def create(self, request, *args, **kwargs):
        serializer = BookingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        movie = serializer.validated_data['movie']
        seats_to_book = serializer.validated_data['seats_booked']

        # Calculate total available seats dynamically
        total_seats = movie.seat_rows * movie.seat_cols
        booked_seats_count = Booking.objects.filter(movie=movie).count()
        available_seats = total_seats - booked_seats_count

        if available_seats >= seats_to_book:
            with transaction.atomic():
                serializer.save(user=request.user)
            return Response(serializer.data, status=201)
        else:
            return Response({"error": "Not enough seats available"}, status=400)

    # Override deletion (just remove booking, no need to adjust available_seats field)
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        with transaction.atomic():
            instance.delete()
        return Response(status=204)

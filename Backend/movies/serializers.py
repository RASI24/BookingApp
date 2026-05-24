# movies/serializers.py
from rest_framework import serializers
from .models import Movie
from bookings.models import Booking

class MovieSerializer(serializers.ModelSerializer):
    booked_seats = serializers.SerializerMethodField()

    class Meta:
        model = Movie
        fields = ['movie_id', 'title', 'genre', 'show_time', 'poster', 'seat_rows', 'seat_cols', 'booked_seats']

    def get_booked_seats(self, obj):
        bookings = Booking.objects.filter(movie=obj)
        seats = []
        for b in bookings:
            if isinstance(b.seats_booked, list):
                seats.extend(b.seats_booked)
        return seats


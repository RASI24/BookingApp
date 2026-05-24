from django.db import models
from django.contrib.auth.models import User
from movies.models import Movie

class Booking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE)
    seats_booked = models.JSONField()  # <-- must be a list like [["A",1],["B",2]]
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.movie.title}"

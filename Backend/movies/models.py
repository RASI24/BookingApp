
from django.db import models

class Movie(models.Model):
    movie_id = models.AutoField(primary_key=True)
    title = models.CharField(max_length=100)
    genre = models.CharField(max_length=50)
    show_time = models.DateTimeField()  # Better for real showtimes
    
    poster = models.ImageField(upload_to='movie_posters/', blank=True, null=True)

        # Admin-configurable seat layout
    seat_rows = models.IntegerField(default=5)
    seat_cols = models.IntegerField(default=8)

    def __str__(self):
        return self.title

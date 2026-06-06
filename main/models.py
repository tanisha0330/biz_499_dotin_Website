from django.db import models

class ContactFormEntry(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True) # Good practice to track when the message was sent

    def __str__(self):
        return f"{self.name} - {self.email}"
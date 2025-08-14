from django.db import models


class Contact(models.Model):
    full_name = models.CharField("نام شخص", max_length=100)
    company_name = models.CharField("نام شرکت", max_length=100)
    city = models.CharField("شهر", max_length=50)
    position = models.CharField("پست سازمانی", max_length=100)
    internal_number = models.CharField(
        "شماره داخلی", max_length=10, blank=True, null=True
    )
    direct_number = models.CharField(
        "شماره مستقیم", max_length=15, blank=True, null=True
    )
    code = models.CharField("کد شرکت", max_length=15, blank=True, null=True)
    fax = models.CharField("فکس", max_length=15, blank=True, null=True)
    room_id = models.CharField("شماره اتاق", max_length=15, blank=True, null=True)
    ivr = models.CharField("تلفن گویا", max_length=15, blank=True, null=True)

    class Meta:
        ordering = ["full_name"]  # Alphabetical order A-Z

    def __str__(self):
        return f"{self.full_name} - {self.company_name}"


class Group(models.Model):
    company_name = models.CharField("نام شرکت", max_length=100)
    code = models.CharField("کد شرکت", max_length=15, blank=True, null=True)
    order = models.PositiveIntegerField("ترتیب نمایش", default=0)  # type: ignore

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return f"{self.company_name}"


class Fax(models.Model):
    company_name = models.CharField("نام شرکت", max_length=100)
    fax = models.CharField("فکس", max_length=15, blank=True, null=True)
    fax_1 = models.CharField("1فکس", max_length=15, blank=True, null=True)
    fax_2 = models.CharField("2فکس", max_length=15, blank=True, null=True)
    ivr = models.CharField("تلفن گویا", max_length=15, blank=True, null=True)
    room_id = models.CharField("شماره اتاق", max_length=15, blank=True, null=True)
    order = models.PositiveIntegerField("ترتیب نمایش", default=0)  # type: ignore

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return f"{self.company_name}"


class Fax1(models.Model):
    company_name = models.CharField("نام شرکت", max_length=100)
    fax = models.CharField("فکس", max_length=15, blank=True, null=True)
    fax_1 = models.CharField("فکس", max_length=15, blank=True, null=True)
    fax_2 = models.CharField("فکس", max_length=15, blank=True, null=True)
    ivr = models.CharField("تلفن گویا", max_length=15, blank=True, null=True)
    order = models.PositiveIntegerField("ترتیب نمایش", default=0)  # type: ignore

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return f"{self.company_name}"

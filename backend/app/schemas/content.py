from typing import Literal

from pydantic import BaseModel, EmailStr, Field


class Step(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    description: str = ""


class Feature(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    description: str = ""


class Metric(BaseModel):
    label: str = Field(min_length=1, max_length=120)
    value: str = Field(min_length=1, max_length=80)
    is_placeholder: bool = True


class ServiceIn(BaseModel):
    title: str = Field(min_length=2, max_length=160)
    slug: str | None = None
    summary: str = Field(default="", max_length=500)
    description: str = ""
    icon: str = "Sparkles"
    image_url: str = ""
    features: list[str] = []
    outcomes: list[str] = []
    process: list[Step] = []
    featured: bool = False
    order: int = 0
    published: bool = True
    is_sample: bool = False
    meta_title: str = ""
    meta_description: str = ""


class IndustryIn(BaseModel):
    title: str = Field(min_length=2, max_length=160)
    slug: str | None = None
    summary: str = Field(default="", max_length=500)
    description: str = ""
    icon: str = "Building2"
    image_url: str = ""
    challenges: list[str] = []
    solutions: list[str] = []
    related_services: list[str] = []
    featured: bool = False
    order: int = 0
    published: bool = True
    is_sample: bool = False
    meta_title: str = ""
    meta_description: str = ""


class ProductIn(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    slug: str | None = None
    tagline: str = ""
    summary: str = Field(default="", max_length=500)
    description: str = ""
    logo_url: str = ""
    mark_color: str = "#1b655c"
    screenshot_url: str = ""
    features: list[Feature] = []
    category: str = ""
    featured: bool = False
    order: int = 0
    published: bool = True
    is_sample: bool = False
    meta_title: str = ""
    meta_description: str = ""


class ProjectIn(BaseModel):
    title: str = Field(min_length=2, max_length=180)
    slug: str | None = None
    summary: str = Field(default="", max_length=500)
    description: str = ""
    industry: str = ""
    thumbnail_url: str = ""
    images: list[str] = []
    technologies: list[str] = []
    client_label: str = "Sample client"
    year: str = ""
    featured: bool = False
    order: int = 0
    published: bool = True
    is_sample: bool = False
    meta_title: str = ""
    meta_description: str = ""


class CaseStudyIn(BaseModel):
    title: str = Field(min_length=2, max_length=180)
    slug: str | None = None
    summary: str = Field(default="", max_length=500)
    industry: str = ""
    client_label: str = "Sample client"
    year: str = ""
    overview: str = ""
    challenge: str = ""
    solution: str = ""
    results: list[Metric] = []
    images: list[str] = []
    technologies: list[str] = []
    featured: bool = False
    order: int = 0
    published: bool = True
    is_sample: bool = False
    meta_title: str = ""
    meta_description: str = ""


class TeamMemberIn(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    designation: str = Field(min_length=2, max_length=120)
    slug: str | None = None
    bio: str = ""
    portrait_url: str = ""
    linkedin_url: str = ""
    department: str = "Leadership"
    order: int = 0
    published: bool = True
    is_placeholder: bool = True


class TestimonialIn(BaseModel):
    quote: str = Field(min_length=8)
    client_name: str = Field(min_length=2, max_length=120)
    designation: str = ""
    company: str = ""
    portrait_url: str = ""
    logo_url: str = ""
    featured: bool = True
    order: int = 0
    published: bool = True
    is_sample: bool = True


class ResourceIn(BaseModel):
    title: str = Field(min_length=2, max_length=180)
    slug: str | None = None
    category: str = Field(min_length=2, max_length=40)
    excerpt: str = ""
    content: str = ""
    cover_url: str = ""
    author: str = "Editorial desk (sample)"
    read_time: str = "6 min"
    featured: bool = False
    order: int = 0
    published: bool = True
    is_sample: bool = False
    meta_title: str = ""
    meta_description: str = ""


class JobIn(BaseModel):
    title: str = Field(min_length=2, max_length=160)
    slug: str | None = None
    department: str = ""
    location: str = ""
    employment_type: str = "Full-time"
    description: str = ""
    requirements: list[str] = []
    order: int = 0
    published: bool = True
    is_sample: bool = False


class InquiryIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: str = Field(default="", max_length=160)
    phone: str = Field(default="", max_length=40)
    service: str = Field(default="", max_length=160)
    budget: str = Field(default="", max_length=80)
    message: str = Field(min_length=10, max_length=5000)
    status: Literal["new", "in_review", "closed"] = "new"
    is_sample: bool = False
    fax_number: str = ""


class ApplicationIn(BaseModel):
    job_id: str = ""
    job_title: str = ""
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(default="", max_length=40)
    portfolio_url: str = ""
    cover_letter: str = Field(min_length=10, max_length=5000)
    resume_url: str = ""
    status: Literal["new", "reviewing", "archived"] = "new"
    is_sample: bool = False
    fax_number: str = ""


class LoginIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class PasswordChangeIn(BaseModel):
    current_password: str = Field(min_length=1, max_length=200)
    new_password: str = Field(min_length=8, max_length=200)

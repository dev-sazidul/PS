from pydantic import BaseModel, Field


class Socials(BaseModel):
    linkedin: str = ""
    x: str = ""
    github: str = ""
    facebook: str = ""
    instagram: str = ""
    youtube: str = ""


class HeroContent(BaseModel):
    eyebrow: str = ""
    headline: str = ""
    highlight: str = ""
    description: str = ""
    primary_label: str = "Explore services"
    primary_href: str = "/services"
    secondary_label: str = "Start a project"
    secondary_href: str = "/contact"
    image_url: str = ""


class Stat(BaseModel):
    label: str
    value: float
    suffix: str = ""
    prefix: str = ""
    is_placeholder: bool = True


class ClientMark(BaseModel):
    name: str
    is_placeholder: bool = True


class TechGroup(BaseModel):
    category: str
    items: list[str] = []


class GalleryImage(BaseModel):
    url: str
    caption: str = ""
    is_placeholder: bool = True


class CulturePoint(BaseModel):
    title: str
    description: str = ""


class ValueItem(BaseModel):
    title: str
    description: str = ""


class AboutContent(BaseModel):
    mission: str = ""
    vision: str = ""
    story_title: str = ""
    story: list[str] = []
    values: list[ValueItem] = []


class LegalContent(BaseModel):
    privacy: str = ""
    terms: str = ""


class SeoContent(BaseModel):
    title: str = "FutureSolutionAI"
    description: str = ""
    keywords: str = ""


class CompanySettingsIn(BaseModel):
    company_name: str = "FutureSolutionAI"
    legal_name: str = "FutureSolutionAI"
    tagline: str = ""
    description: str = ""
    footer_blurb: str = ""
    demo_notice: str = ""
    email: str = ""
    phone: str = ""
    address: str = ""
    hours: str = ""
    contact_is_placeholder: bool = True
    socials: Socials = Field(default_factory=Socials)
    hero: HeroContent = Field(default_factory=HeroContent)
    stats: list[Stat] = []
    clients: list[ClientMark] = []
    technologies: list[TechGroup] = []
    gallery: list[GalleryImage] = []
    culture_points: list[CulturePoint] = []
    about: AboutContent = Field(default_factory=AboutContent)
    homepage_copy: dict[str, str] = {}
    careers_intro: str = ""
    legal: LegalContent = Field(default_factory=LegalContent)
    seo: SeoContent = Field(default_factory=SeoContent)
    is_sample: bool = True

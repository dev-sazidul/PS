"""Sample website content.

Every record is fictional demonstration content. Leadership names, client marks,
testimonials, statistics, and portraits are placeholders, not real people or
verified company facts.
"""


def photo(image_id: str, width: int = 1600) -> str:
    return f"https://images.unsplash.com/{image_id}?auto=format&fit=crop&w={width}&q=80"


def portrait(image_id: str) -> str:
    return f"https://images.unsplash.com/{image_id}?auto=format&fit=crop&w=900&h=1120&q=80&crop=faces"


PLACEHOLDER_BIO = (
    "Placeholder profile. This card is reserved for a real leader. "
    "Replace the name, biography, portrait, and LinkedIn URL in the admin dashboard. "
    "The current portrait is a stock photograph and does not depict a company employee."
)

SERVICES = [
    {
        "title": "Custom Software Development",
        "slug": "custom-software-development",
        "icon": "Blocks",
        "summary": "Platforms and internal systems shaped around the way your organization actually works.",
        "description": "We design and build software when a packaged tool would bend the business out of shape. Engagements start with the operating model, the data that matters, and the constraints of the teams who will live with the system.\n\nThe result is a product with a clear boundary, a maintainable codebase, and a release rhythm your staff can trust after the project team steps back.",
        "features": ["Domain modeling and system boundaries", "Modular service architecture", "Integration with existing systems", "Operational handover and documentation"],
        "outcomes": ["A system your teams can change without a rewrite", "Fewer manual workarounds", "A roadmap tied to business operations"],
        "process": [
            {"title": "Frame", "description": "Map users, data, and the decisions the software has to support."},
            {"title": "Build", "description": "Ship in thin slices, with production-like environments from the start."},
            {"title": "Steady", "description": "Leave behind tests, runbooks, and a team that can own the next release."},
        ],
        "image_url": photo("photo-1551434678-e076c223a692"),
        "featured": True,
        "order": 1,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Web Application Development",
        "slug": "web-application-development",
        "icon": "Globe",
        "summary": "Secure, accessible web applications for customers, partners, and internal staff.",
        "description": "We build web applications that stay coherent as they grow: authenticated portals, operational consoles, and customer-facing products. Interface, API, and data design are treated as one system.\n\nPerformance, accessibility, and authorization are part of the build, not a checklist added the week before launch.",
        "features": ["Product UX and interface systems", "API and data design", "Role-based access", "Observability and release pipelines"],
        "outcomes": ["Faster everyday tasks for real users", "A codebase new engineers can enter", "Releases that do not depend on heroics"],
        "process": [
            {"title": "Journey", "description": "Specify the tasks people repeat and the edge cases that cause support load."},
            {"title": "Interface", "description": "Design a system, then implement it in the same components the product will ship."},
            {"title": "Harden", "description": "Cover permissions, failure states, and the paths support staff actually use."},
        ],
        "image_url": photo("photo-1460925895917-afdab827c52f"),
        "featured": True,
        "order": 2,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Mobile Application Development",
        "slug": "mobile-application-development",
        "icon": "Smartphone",
        "summary": "Native and cross-platform apps for field teams and customer experiences.",
        "description": "Mobile work is scoped around connectivity, device constraints, and the job to be done on site or on the move. We build iOS and Android products, including offline-tolerant flows where the work cannot wait for a signal.\n\nStore release, analytics, and support tooling are planned with the first version, not bolted on later.",
        "features": ["iOS and Android delivery", "Offline-tolerant workflows", "Secure device storage", "Release and support operations"],
        "outcomes": ["Field work that does not stall offline", "A shared design language with the web product", "A release process the team can repeat"],
        "process": [
            {"title": "Context", "description": "Observe the environment: gloves, glare, poor networks, shared devices."},
            {"title": "Prototype", "description": "Test the critical path on device before the rest of the backlog grows."},
            {"title": "Release", "description": "Ship through the stores with crash reporting and a rollback plan."},
        ],
        "image_url": photo("photo-1512941937669-90a1b58e7e9c"),
        "featured": False,
        "order": 3,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "UI/UX Design",
        "slug": "ui-ux-design",
        "icon": "PenTool",
        "summary": "Product design that makes complex work feel calm, legible, and fast.",
        "description": "Design at FutureSolutionAI is a decision practice. We clarify the task, the information hierarchy, and the states a screen must survive: empty, loading, error, and permission denied.\n\nVisual design follows the content. The goal is an interface staff can teach to a new colleague in an afternoon.",
        "features": ["Research and task mapping", "Interface systems", "Prototypes tested with users", "Design-to-engineering handoff"],
        "outcomes": ["Fewer support tickets caused by the interface", "A shared component language", "Decisions recorded, not trapped in files"],
        "process": [
            {"title": "Listen", "description": "Interview the people who do the work and read the tickets they file."},
            {"title": "Shape", "description": "Prototype the hardest screen first."},
            {"title": "Specify", "description": "Hand engineering a system, not a pile of disconnected mockups."},
        ],
        "image_url": photo("photo-1545235617-9465d2a55698"),
        "featured": False,
        "order": 4,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "AI & Machine Learning",
        "slug": "ai-and-machine-learning",
        "icon": "BrainCircuit",
        "summary": "Applied models and assistants grounded in your data, with a human still accountable.",
        "description": "We apply machine learning where it removes a real bottleneck: classification, retrieval, forecasting, and assisted workflows. The work includes the unglamorous parts — data quality, evaluation, and a path for a person to override the model.\n\nWe do not recommend a model until the baseline process is understood and the cost of a wrong answer is named.",
        "features": ["Use-case framing and evaluation", "Retrieval and assistant workflows", "Model integration and monitoring", "Human review paths"],
        "outcomes": ["A measured improvement on a defined task", "Auditability for sensitive decisions", "An operating plan, not a demo"],
        "process": [
            {"title": "Baseline", "description": "Measure how the work is done today and what a useful improvement would be."},
            {"title": "Prove", "description": "Evaluate on your data before committing to a production design."},
            {"title": "Operate", "description": "Monitor drift, cost, and the cases people still have to catch."},
        ],
        "image_url": photo("photo-1504384308090-c894fdcc538d"),
        "featured": True,
        "order": 5,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Cloud & DevOps",
        "slug": "cloud-and-devops",
        "icon": "Cloud",
        "summary": "Environments, pipelines, and operational habits that make releases ordinary.",
        "description": "We set up cloud platforms so a product can be deployed, observed, and recovered by the team that owns it. Infrastructure is written down, environments stay comparable, and secrets are not passed around in chat.\n\nThe measure of success is a calm release, not a diagram.",
        "features": ["Cloud architecture", "Infrastructure as code", "CI/CD and environment parity", "Monitoring, backups, and recovery"],
        "outcomes": ["Releases that are repeatable", "Clear ownership of production", "Fewer environments that only one person understands"],
        "process": [
            {"title": "Inventory", "description": "List what actually runs, who can change it, and how it fails."},
            {"title": "Simplify", "description": "Reduce snowflake steps before adding new tooling."},
            {"title": "Rehearse", "description": "Practice restore and rollback while the stakes are still low."},
        ],
        "image_url": photo("photo-1451187580459-43490279c0fa"),
        "featured": False,
        "order": 6,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "ERP & CRM Solutions",
        "slug": "erp-and-crm-solutions",
        "icon": "Building2",
        "summary": "Operational systems for finance, customers, and the handoff between them.",
        "description": "ERP and CRM programs fail when they start with a feature tour. We start with the records the business must trust: the customer, the order, the invoice, the case.\n\nConfiguration, integration, and the edge cases in between are designed together so teams are not reconciling spreadsheets every Friday.",
        "features": ["Process and data mapping", "Platform configuration", "Integration with line-of-business tools", "Training and adoption support"],
        "outcomes": ["One record people agree on", "Less rekeying between teams", "Reports that match the work"],
        "process": [
            {"title": "Records", "description": "Agree what a customer, order, or case means before configuring fields."},
            {"title": "Fit", "description": "Configure the platform, and build only the gaps that matter."},
            {"title": "Adopt", "description": "Train against real scenarios and measure the workarounds that remain."},
        ],
        "image_url": photo("photo-1553877522-43269d4ea984"),
        "featured": False,
        "order": 7,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "E-commerce Development",
        "slug": "ecommerce-development",
        "icon": "ShoppingBag",
        "summary": "Commerce experiences connected to inventory, payments, and service.",
        "description": "We build commerce systems that respect merchandising, fulfillment, and the customer who needs an answer after the order. Storefronts are only one surface; the order pipeline is the product.\n\nPayments, tax, catalog, and support tools are designed so a promotion does not become an operations incident.",
        "features": ["Storefront and catalog UX", "Checkout and payments", "Order and inventory integration", "Service tools for post-purchase care"],
        "outcomes": ["A checkout path that support can explain", "Catalog changes that do not require a deploy", "Operations visibility after the sale"],
        "process": [
            {"title": "Catalog", "description": "Model products, prices, and exceptions the way merchants talk about them."},
            {"title": "Checkout", "description": "Design payment, tax, and failure states with finance in the room."},
            {"title": "Care", "description": "Connect service teams to the same order the customer sees."},
        ],
        "image_url": photo("photo-1556742049-0cfed4f6a45d"),
        "featured": False,
        "order": 8,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Quality Assurance & Testing",
        "slug": "quality-assurance-and-testing",
        "icon": "ShieldCheck",
        "summary": "A test practice aimed at the failures that would actually reach a customer.",
        "description": "We build quality into delivery: risk-based test strategy, automation where it pays for itself, and exploratory testing where it does not. The point is information about release risk, not a percentage on a slide.\n\nTeams leave with a suite they can run, and a habit of writing the next test beside the next change.",
        "features": ["Risk-based test strategy", "Automated regression", "Exploratory testing", "Release criteria that mean something"],
        "outcomes": ["Fewer escaped defects in critical paths", "A suite the team will keep", "Clearer go / no-go conversations"],
        "process": [
            {"title": "Risk", "description": "Name the flows where a failure is expensive."},
            {"title": "Cover", "description": "Automate the stable paths and explore the new ones."},
            {"title": "Signal", "description": "Report what is untested, not only what passed."},
        ],
        "image_url": photo("photo-1516321318423-f06f85e504b3"),
        "featured": False,
        "order": 9,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Software Maintenance",
        "slug": "software-maintenance",
        "icon": "Wrench",
        "summary": "Care for systems already in production: fixes, upgrades, and quiet improvements.",
        "description": "Most software spends its life being maintained. We take on that work with a backlog, a service level, and enough context to change the system safely.\n\nMaintenance here includes dependency upgrades, incident follow-through, and the small product improvements that keep a system from rotting.",
        "features": ["Backlog and incident care", "Dependency and platform upgrades", "Performance investigation", "Knowledge transfer"],
        "outcomes": ["A system that stays patchable", "Shorter incident recovery", "A team that is not afraid of the code"],
        "process": [
            {"title": "Orient", "description": "Read the system, the alerts, and the last six months of changes."},
            {"title": "Stabilize", "description": "Fix the failures that consume the team before adding scope."},
            {"title": "Improve", "description": "Schedule upgrades and small product fixes as ordinary work."},
        ],
        "image_url": photo("photo-1581092918056-0c4c3acd3781"),
        "featured": False,
        "order": 10,
        "published": True,
        "is_sample": True,
    },
]

INDUSTRIES = [
    {
        "title": "FinTech & Banking",
        "slug": "fintech-and-banking",
        "icon": "Landmark",
        "summary": "Onboarding, servicing, and operational tools for regulated financial products.",
        "description": "Financial software has to be explainable. We design customer and operations systems with audit trails, permissions, and the slow paths — exceptions, reversals, and reviews — treated as first-class flows.",
        "challenges": ["Fragmented customer and ledger data", "Manual reviews that do not scale", "Release fear in regulated environments"],
        "solutions": ["Clear domain boundaries and audit history", "Assisted reviews with a human decision", "Delivery practices that make change routine"],
        "related_services": ["custom-software-development", "web-application-development", "quality-assurance-and-testing"],
        "image_url": photo("photo-1486406146926-c627a92ad1ab"),
        "featured": True,
        "order": 1,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Healthcare",
        "slug": "healthcare",
        "icon": "HeartPulse",
        "summary": "Care coordination and clinical operations software that respects the working day.",
        "description": "Healthcare tools fail when they add clicks to an already crowded shift. We design around the task in the room: scheduling, handoff, and the status a coordinator needs without opening five systems.",
        "challenges": ["Scheduling spread across inboxes", "Handoffs that lose context", "Software that ignores clinical time pressure"],
        "solutions": ["Shared schedules and clear ownership", "Handoff views built from real shifts", "Interfaces that stay quiet under load"],
        "related_services": ["custom-software-development", "ui-ux-design", "mobile-application-development"],
        "image_url": photo("photo-1576091160399-112ba8d25d1d"),
        "featured": True,
        "order": 2,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Education & EdTech",
        "slug": "education-and-edtech",
        "icon": "GraduationCap",
        "summary": "Learning platforms and campus operations that teachers and students can actually use.",
        "description": "Education products have many audiences: learners, instructors, and the administrators who keep the term moving. We design for all three, including the week when enrollment data is still wrong.",
        "challenges": ["Tools that fit vendors better than classrooms", "Enrollment data that arrives late", "Content that is hard to keep current"],
        "solutions": ["Role-specific experiences", "Imports and corrections as a workflow", "Authoring tools staff will keep using"],
        "related_services": ["web-application-development", "ui-ux-design", "mobile-application-development"],
        "image_url": photo("photo-1503676260728-1c00da094a0b"),
        "featured": False,
        "order": 3,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "E-commerce & Retail",
        "slug": "ecommerce-and-retail",
        "icon": "Store",
        "summary": "Catalog, checkout, and service systems for retailers who sell in more than one place.",
        "description": "Retail operations break at the seams between the storefront, the warehouse, and the person answering the customer. We build those seams on purpose.",
        "challenges": ["Catalog inconsistency across channels", "Promotions that surprise fulfillment", "Service teams working from partial orders"],
        "solutions": ["A catalog model merchants control", "Promotion rules finance can review", "One order view for service"],
        "related_services": ["ecommerce-development", "web-application-development", "erp-and-crm-solutions"],
        "image_url": photo("photo-1441986300917-64674bd600d8"),
        "featured": False,
        "order": 4,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Logistics & Transportation",
        "slug": "logistics-and-transportation",
        "icon": "Truck",
        "summary": "Visibility and coordination software for freight, yards, and last-mile teams.",
        "description": "Logistics software is judged on the exception: the late truck, the missing scan, the customer who calls. We design for that moment, and for the dispatcher who is already on the phone.",
        "challenges": ["Status trapped in calls and spreadsheets", "Exceptions discovered too late", "Mobile tools that assume perfect connectivity"],
        "solutions": ["A shared picture of work in motion", "Exception queues with ownership", "Offline-tolerant field apps"],
        "related_services": ["custom-software-development", "mobile-application-development", "cloud-and-devops"],
        "image_url": photo("photo-1586528116311-ad8dd3c8310d"),
        "featured": True,
        "order": 5,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Real Estate",
        "slug": "real-estate",
        "icon": "Home",
        "summary": "Listing, leasing, and property operations tools for portfolios and brokerages.",
        "description": "Real estate work is a chain of documents, viewings, and handoffs. We build systems that keep the listing, the applicant, and the work order attached to the same property.",
        "challenges": ["Listings maintained in too many places", "Leasing status nobody trusts", "Maintenance requests that vanish"],
        "solutions": ["One property record", "Leasing pipelines with a real status", "Work orders that reach the person on site"],
        "related_services": ["web-application-development", "mobile-application-development", "erp-and-crm-solutions"],
        "image_url": photo("photo-1560518883-ce09059eeffa"),
        "featured": False,
        "order": 6,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Manufacturing",
        "slug": "manufacturing",
        "icon": "Factory",
        "summary": "Production, quality, and maintenance software that belongs on the floor.",
        "description": "Plant systems have to survive noise, gloves, and a shift change. We design operational software with the floor leads who will be asked to trust the numbers.",
        "challenges": ["Paper that never quite matches the system", "Quality data captured too late", "Maintenance knowledge held by a few people"],
        "solutions": ["Capture at the point of work", "Quality signals during the shift", "Procedures the next shift can follow"],
        "related_services": ["custom-software-development", "mobile-application-development", "ai-and-machine-learning"],
        "image_url": photo("photo-1581091226825-a6a2a5aee158"),
        "featured": False,
        "order": 7,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Telecom",
        "slug": "telecom",
        "icon": "Radio",
        "summary": "Customer care, provisioning, and partner tools for communications providers.",
        "description": "Telecom operations depend on orders that cross networks, partners, and billing. We build the customer and provisioning experiences that make that chain visible.",
        "challenges": ["Orders with no single status", "Care agents switching between legacy tools", "Partner handoffs without a record"],
        "solutions": ["An order timeline people can explain", "Care desktops organized by task", "Partner exchanges with a paper trail"],
        "related_services": ["custom-software-development", "web-application-development", "software-maintenance"],
        "image_url": photo("photo-1550751827-4bd374c3f58b"),
        "featured": False,
        "order": 8,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Travel & Hospitality",
        "slug": "travel-and-hospitality",
        "icon": "Plane",
        "summary": "Guest and operations software for stays, trips, and the teams behind them.",
        "description": "Hospitality software is felt at the desk and on the phone. We design guest journeys and the staff tools that have to keep up when a plan changes at the last hour.",
        "challenges": ["Guest context split across systems", "Last-minute changes that staff hear first", "Loyalty promises the property cannot see"],
        "solutions": ["A guest record the desk can use", "Change workflows with an owner", "Offers that operations can honor"],
        "related_services": ["web-application-development", "mobile-application-development", "ui-ux-design"],
        "image_url": photo("photo-1436491865332-7a61a109cc05"),
        "featured": False,
        "order": 9,
        "published": True,
        "is_sample": True,
    },
    {
        "title": "Startups & Enterprises",
        "slug": "startups-and-enterprises",
        "icon": "Rocket",
        "summary": "Delivery partnerships for new products and for organizations replacing a core system.",
        "description": "The size of the company changes the politics, not the need for a clear system boundary. We work with founding teams and with enterprises that need a new platform beside the one they cannot turn off yet.",
        "challenges": ["Unclear product scope", "Legacy systems that still run the business", "Teams that have never shipped together"],
        "solutions": ["A first release with a hard edge", "Integration instead of a big-bang cutover", "A delivery cadence both sides can see"],
        "related_services": ["custom-software-development", "cloud-and-devops", "ui-ux-design"],
        "image_url": photo("photo-1559136555-9303baea8ebd"),
        "featured": True,
        "order": 10,
        "published": True,
        "is_sample": True,
    },
]


def _product(name, slug, tagline, summary, description, category, color, image, features, order, featured=False):
    return {
        "name": name,
        "slug": slug,
        "tagline": tagline,
        "summary": summary,
        "description": description,
        "logo_url": "",
        "mark_color": color,
        "screenshot_url": image,
        "features": [{"title": title, "description": text} for title, text in features],
        "category": category,
        "featured": featured,
        "order": order,
        "published": True,
        "is_sample": True,
    }


PRODUCTS = [
    _product(
        "Ledgerline",
        "ledgerline",
        "Finance operations, with the exceptions visible.",
        "A sample finance operations workspace for close, approvals, and the items that do not match.",
        "Ledgerline is a demonstration product. It represents the kind of finance operations workspace FutureSolutionAI builds: close tasks, approvals, and a queue for the entries that need a person. It is not a live financial system and the figures in its samples are not real.",
        "Finance",
        "#1b655c",
        photo("photo-1551288049-bebda4e38f71"),
        [
            ("Close tasks", "A shared list of what must be finished before the period can close."),
            ("Exception queue", "Items that fail a rule wait for a named reviewer."),
            ("Approval trail", "Decisions stay attached to the record that prompted them."),
            ("Export", "Packets finance can hand to an auditor without a scavenger hunt."),
        ],
        1,
        True,
    ),
    _product(
        "Carepath",
        "carepath",
        "Coordination for clinics that live in the schedule.",
        "A sample care-coordination portal for schedules, handoffs, and the status of a day.",
        "Carepath is sample product content. It shows how a coordination portal can hold the schedule, the handoff, and the unresolved items from a shift. It is not a medical device and it is not connected to a real clinic.",
        "Healthcare",
        "#9c7a45",
        photo("photo-1576091160399-112ba8d25d1d"),
        [
            ("Day board", "Rooms, clinicians, and delays on one board."),
            ("Handoff", "The next shift inherits unresolved items, not a blank note."),
            ("Patient context", "Only the operational context the coordinator needs."),
            ("Follow-up", "Tasks that outlive the appointment have an owner."),
        ],
        2,
        True,
    ),
    _product(
        "Northstar",
        "northstar",
        "A customer platform your service team will recognize.",
        "A sample CRM for accounts, cases, and the promises a company has already made.",
        "Northstar is a demonstration customer platform. It stands in for the CRM and case tools FutureSolutionAI implements. Sample records are fictional. Replace this product entry when a real product is ready to publish.",
        "Customer operations",
        "#9d4a36",
        photo("photo-1460925895917-afdab827c52f"),
        [
            ("Account record", "The customer, the contract, and the open promises in one place."),
            ("Case desk", "Work organized by what the agent has to do next."),
            ("Handoff notes", "Context that survives a change of owner."),
            ("Pipeline", "A status the team agrees on, with a history."),
        ],
        3,
        True,
    ),
    _product(
        "Freightboard",
        "freightboard",
        "Visibility for freight that is already moving.",
        "A sample logistics console for shipments, exceptions, and the call already in progress.",
        "Freightboard is sample product content for a logistics visibility console. It illustrates exception handling and shipment status. It is not tracking live freight.",
        "Logistics",
        "#243044",
        photo("photo-1586528116311-ad8dd3c8310d"),
        [
            ("Shipment timeline", "Scans and delays in the order they happened."),
            ("Exception queue", "Late, missing, and held freight with an owner."),
            ("Dispatcher view", "The calls that need a decision before the next hour."),
            ("Customer update", "A status that matches what operations can see."),
        ],
        4,
        True,
    ),
]


def _project(title, slug, summary, description, industry, image, images, technologies, year, order):
    return {
        "title": title,
        "slug": slug,
        "summary": summary,
        "description": description,
        "industry": industry,
        "thumbnail_url": image,
        "images": images,
        "technologies": technologies,
        "client_label": "Sample client",
        "year": year,
        "featured": True,
        "order": order,
        "published": True,
        "is_sample": True,
    }


PROJECTS = [
    _project(
        "Retail platform modernization",
        "retail-platform-modernization",
        "A sample case about replacing a storefront without losing the order pipeline.",
        "This is a sample project story. It describes how a retailer might replace a storefront while keeping catalog, checkout, and service on one order record. The client is fictional.",
        "E-commerce & Retail",
        photo("photo-1441986300917-64674bd600d8"),
        [photo("photo-1441986300917-64674bd600d8"), photo("photo-1556742049-0cfed4f6a45d")],
        ["TypeScript", "React", "Node.js", "PostgreSQL"],
        "2025",
        1,
    ),
    _project(
        "Digital account onboarding",
        "digital-account-onboarding",
        "A sample case about making account opening reviewable, not just faster.",
        "This is a sample project story. It describes an onboarding flow where automated checks and human review share one case file. The institution is fictional.",
        "FinTech & Banking",
        photo("photo-1486406146926-c627a92ad1ab"),
        [photo("photo-1486406146926-c627a92ad1ab"), photo("photo-1551288049-bebda4e38f71")],
        ["TypeScript", "Python", "PostgreSQL", "AWS"],
        "2024",
        2,
    ),
    _project(
        "Clinic scheduling",
        "clinic-scheduling",
        "A sample case about a schedule the front desk and the floor can share.",
        "This is a sample project story. It describes a clinic schedule and handoff board. It is not a deployment in a real health system.",
        "Healthcare",
        photo("photo-1576091160399-112ba8d25d1d"),
        [photo("photo-1576091160399-112ba8d25d1d"), photo("photo-1519494026892-80bbd2d6fd0d")],
        ["React", "Python", "PostgreSQL"],
        "2025",
        3,
    ),
    _project(
        "Workforce learning portal",
        "workforce-learning-portal",
        "A sample case about learning operations for a distributed workforce.",
        "This is a sample project story. It describes a portal for assignments, completion, and the managers who need a true status. The employer is fictional.",
        "Education & EdTech",
        photo("photo-1503676260728-1c00da094a0b"),
        [photo("photo-1503676260728-1c00da094a0b"), photo("photo-1522071820081-009f0129c71c")],
        ["React", "Node.js", "MongoDB"],
        "2024",
        4,
    ),
]


def _case(title, slug, summary, industry, year, overview, challenge, solution, results, images, technologies, order):
    return {
        "title": title,
        "slug": slug,
        "summary": summary,
        "industry": industry,
        "client_label": "Sample client",
        "year": year,
        "overview": overview,
        "challenge": challenge,
        "solution": solution,
        "results": [{"label": label, "value": value, "is_placeholder": True} for label, value in results],
        "images": images,
        "technologies": technologies,
        "featured": True,
        "order": order,
        "published": True,
        "is_sample": True,
    }


CASE_STUDIES = [
    _case(
        "Retail platform modernization",
        "retail-platform-modernization",
        "A sample case study. Figures and the client are placeholders.",
        "E-commerce & Retail",
        "2025",
        "The sample client was selling through a storefront that could not share an order with service or the warehouse. Promotions were edited in one system and discovered in another.",
        "Peak season exposed the gap. Service agents could not see whether an order had left the building, and merchandisers could not tell which price the customer had actually been shown.",
        "The sample program put catalog, checkout, and the order timeline on one record. Service, finance, and fulfillment read the same status. The storefront became a client of that record rather than the owner of a private copy.",
        [("Sample cycle time", "−30%"), ("Sample manual fixes", "−45%"), ("Channels on one order", "3")],
        PROJECTS[0]["images"],
        PROJECTS[0]["technologies"],
        1,
    ),
    _case(
        "Digital account onboarding",
        "digital-account-onboarding",
        "A sample case study. Figures and the institution are placeholders.",
        "FinTech & Banking",
        "2024",
        "The sample institution wanted more applications to finish online without making the review team guess why a case had stopped.",
        "Checks lived in separate tools. When a reviewer opened a case, the reason it was waiting was often a conversation, not a field.",
        "The sample build gave every application one case file: documents, automated checks, and the reviewer’s decision. Automation proposed a path. A person remained accountable for the outcome.",
        [("Sample completion", "+18%"), ("Sample review time", "−22%"), ("Audit trail", "1 file")],
        PROJECTS[1]["images"],
        PROJECTS[1]["technologies"],
        2,
    ),
    _case(
        "Clinic scheduling",
        "clinic-scheduling",
        "A sample case study. It does not describe a real clinic.",
        "Healthcare",
        "2025",
        "The sample clinic ran the day from a schedule, a whiteboard, and a trail of messages. Delays were visible only to the person standing in front of them.",
        "Front desk and floor leads did not share a picture of which rooms were late, and handoff notes rarely survived the shift change.",
        "The sample board showed rooms, delays, and unresolved items. Handoff became a list with owners instead of a message thread.",
        [("Sample delayed rooms visible", "Same day"), ("Handoff items kept", "100%*"), ("Tools replaced", "3")],
        PROJECTS[2]["images"],
        PROJECTS[2]["technologies"],
        3,
    ),
    _case(
        "Workforce learning portal",
        "workforce-learning-portal",
        "A sample case study. Completion figures are illustrative.",
        "Education & EdTech",
        "2024",
        "The sample employer assigned training across regions and then discovered completion in spreadsheets a month later.",
        "Managers could not tell a missed assignment from a reporting lag, so reminders went to everyone.",
        "The sample portal tracked assignment, completion, and exceptions. Managers saw who was actually behind, and learners saw one place to finish the work.",
        [("Sample on-time completion", "+25%"), ("Reminder noise", "Lower"), ("Regions", "6")],
        PROJECTS[3]["images"],
        PROJECTS[3]["technologies"],
        4,
    ),
]

TEAM = [
    ("Chief Executive Officer", "chief-executive-officer", "photo-1560250097-0b93528c311a", 1),
    ("Chief Technology Officer", "chief-technology-officer", "photo-1573496359142-b8d87734a5a2", 2),
    ("Chief Operating Officer", "chief-operating-officer", "photo-1519085360753-af0119f7cbe7", 3),
    ("Head of Operations", "head-of-operations", "photo-1573497019940-1c28c88b4f3e", 4),
    ("Head of Engineering", "head-of-engineering", "photo-1472099645785-5658abf4ff4e", 5),
    ("Project Manager", "project-manager", "photo-1580489944761-15a19d654956", 6),
]

TEAM_MEMBERS = [
    {
        "full_name": "Name to be announced",
        "designation": designation,
        "slug": slug,
        "bio": PLACEHOLDER_BIO,
        "portrait_url": portrait(image_id),
        "linkedin_url": "",
        "department": "Leadership",
        "order": order,
        "published": True,
        "is_placeholder": True,
    }
    for designation, slug, image_id, order in TEAM
]

TESTIMONIALS = [
    {
        "quote": "Sample testimonial. Replace this sentence with a real client quote, and replace the name, role, and company before publishing.",
        "client_name": "Sample client",
        "designation": "Director of Digital",
        "company": "Sample company",
        "portrait_url": portrait("photo-1500648767791-00dcc994a43e"),
        "order": 1,
    },
    {
        "quote": "Sample testimonial. The layout shows how a longer remark sits beside a role and a company name. This remark is not from a customer.",
        "client_name": "Sample client",
        "designation": "Head of Operations",
        "company": "Sample company",
        "portrait_url": portrait("photo-1544005313-94ddf0286df2"),
        "order": 2,
    },
    {
        "quote": "Sample testimonial. Use this space for a specific outcome a real client is willing to stand behind.",
        "client_name": "Sample client",
        "designation": "VP of Product",
        "company": "Sample company",
        "portrait_url": portrait("photo-1507003211169-0a1dd7228f2d"),
        "order": 3,
    },
    {
        "quote": "Sample testimonial. A useful quote names the work, not a vague claim of excellence. This one is a placeholder.",
        "client_name": "Sample client",
        "designation": "Chief Information Officer",
        "company": "Sample company",
        "portrait_url": portrait("photo-1573496359142-b8d87734a5a2"),
        "order": 4,
    },
]
for item in TESTIMONIALS:
    item.update({"featured": True, "published": True, "is_sample": True, "logo_url": ""})


def _article(title, slug, category, excerpt, content, image, order, featured=False, minutes="6 min"):
    return {
        "title": title,
        "slug": slug,
        "category": category,
        "excerpt": excerpt,
        "content": content,
        "cover_url": photo(image),
        "author": "Editorial desk (sample)",
        "read_time": minutes,
        "featured": featured,
        "order": order,
        "published": True,
        "is_sample": True,
    }


RESOURCES = [
    _article(
        "How we scope a platform before we estimate it",
        "how-we-scope-a-platform",
        "blog",
        "A sample essay on naming the system boundary before talking about timeline.",
        """## Start with the record\n\nA platform estimate is a guess until the team agrees which record the system owns. The customer, the order, the shipment, the case — one of them is the center. Everything else refers to it.\n\n## Write the exceptions\n\nThe happy path is not the scope. The reversal, the partial delivery, the application that waits for a document: those are the pages that decide the size of the work.\n\n## Then estimate\n\nWith the boundary and the exceptions named, a timeline is a plan instead of a wish. This article is sample writing for the demonstration site.\n""",
        "photo-1454165804606-c3d57bc86b40",
        1,
        True,
    ),
    _article(
        "Choosing a system boundary",
        "choosing-a-system-boundary",
        "insight",
        "A sample note on what a new system should own, and what it should leave alone.",
        """## Own less than you want\n\nA new system that tries to replace every neighboring tool in the first release will be late and unclear. Choose the decision it must get right, and integrate with the rest.\n\n## Name the neighbor\n\nIf billing, identity, or the warehouse already has a system of record, say so in the first workshop. The boundary is a product decision, not an accident of the backlog.\n\nThis insight is sample content.\n""",
        "photo-1553877522-43269d4ea984",
        2,
        True,
    ),
    _article(
        "Sample note: retail platform modernization",
        "sample-retail-platform-note",
        "case-study",
        "A short sample article that points at the longer retail case study.",
        """## Read the case\n\nThe longer write-up lives on the case study page for retail platform modernization. It is sample content about a fictional retailer.\n\nThe point of the story is the order record: one status for the storefront, the warehouse, and the person on the phone.\n""",
        "photo-1441986300917-64674bd600d8",
        3,
        False,
    ),
    _article(
        "Studio note: this website is running on sample content",
        "studio-note-sample-content",
        "news",
        "A sample news item explaining what on this site is real software and what is placeholder copy.",
        """## What is real\n\nThe website, the admin dashboard, and the APIs are functional. Inquiries and applications are stored.\n\n## What is not\n\nStatistics, client marks, testimonials, project stories, and leadership profiles are placeholders. Stock portraits are not employees. Replace them in the admin before treating the site as a public company profile.\n""",
        "photo-1497366216548-37526070297c",
        4,
        False,
    ),
    _article(
        "A short brief on delivery risk",
        "a-short-brief-on-delivery-risk",
        "whitepaper",
        "Sample whitepaper. The full document would be issued on request after legal review.",
        """## What this is\n\nThis page is a sample brief, not a downloadable whitepaper. It sketches how FutureSolutionAI talks about delivery risk: scope edges, integration unknowns, and the date that is actually a wish.\n\n## Ask for the real document\n\nWhen a genuine brief exists, replace this entry and attach the file. Until then, treat the text as demonstration copy.\n""",
        "photo-1450101499163-c8848c66ca85",
        5,
        False,
        "8 min",
    ),
    _article(
        "Testing a release candidate without theatre",
        "testing-a-release-candidate",
        "tutorial",
        "A sample tutorial for deciding what to test the week of a release.",
        """## List the expensive failures\n\nWrite down the five paths where a defect would reach a customer or block a shift. Test those first, by hand if the automation is not ready.\n\n## Say what you did not test\n\nA useful release note includes the areas left unexercised. Silence is not coverage.\n\nThis tutorial is sample content for the resources library.\n""",
        "photo-1516321318423-f06f85e504b3",
        6,
        True,
        "5 min",
    ),
]

JOBS = [
    {
        "title": "Senior Product Engineer",
        "slug": "senior-product-engineer",
        "department": "Engineering",
        "location": "Hybrid or remote (placeholder)",
        "employment_type": "Full-time",
        "description": "Sample opening. You would design and build product features with a small team, write the tests you want the next person to trust, and sit with the operational consequences of the release. Replace this description with a real role before recruiting.",
        "requirements": ["Experience shipping web products", "Care for maintainable interfaces and APIs", "Comfort discussing tradeoffs with non-engineers"],
        "order": 1,
    },
    {
        "title": "Product Designer",
        "slug": "product-designer",
        "department": "Design",
        "location": "Hybrid or remote (placeholder)",
        "employment_type": "Full-time",
        "description": "Sample opening. You would map tasks, design the hard screens, and specify a system engineering can build. This listing is not an active search until it is edited and the sample flag is removed.",
        "requirements": ["A portfolio of product work, not only campaigns", "Experience prototyping and testing with users", "Clear writing"],
        "order": 2,
    },
    {
        "title": "Delivery Manager",
        "slug": "delivery-manager",
        "department": "Delivery",
        "location": "Hybrid (placeholder)",
        "employment_type": "Full-time",
        "description": "Sample opening. You would keep scope, risk, and communication honest across a client engagement. The role title is illustrative until a real requisition replaces it.",
        "requirements": ["Experience running software delivery", "Comfort saying when a date is at risk", "Care for the team doing the work"],
        "order": 3,
    },
    {
        "title": "Cloud Engineer",
        "slug": "cloud-engineer",
        "department": "Engineering",
        "location": "Remote (placeholder)",
        "employment_type": "Full-time",
        "description": "Sample opening. You would make environments, pipelines, and recovery boring in the best way. Do not treat this as a live vacancy until the listing is updated.",
        "requirements": ["Production cloud experience", "Infrastructure as code", "Interest in operability, not only provisioning"],
        "order": 4,
    },
]
for job in JOBS:
    job.update({"published": True, "is_sample": True})

CONTENT = {
    "services": SERVICES,
    "industries": INDUSTRIES,
    "products": PRODUCTS,
    "projects": PROJECTS,
    "case_studies": CASE_STUDIES,
    "team_members": TEAM_MEMBERS,
    "testimonials": TESTIMONIALS,
    "resources": RESOURCES,
    "job_openings": JOBS,
}

PRIVACY = """## Placeholder policy

This privacy text is a demonstration draft for the FutureSolutionAI website. Have counsel review it before the site is used in production.

## Information submitted through the site

If you use the project form or a job application, we store the details you submit: name, email, company, phone if provided, the service or role you select, and the message or letter you write. Files you upload, such as a résumé, are stored with that application.

## How that information is used

Submissions are used to respond to the inquiry or application. Administrators of this website can view them in the private dashboard. They are not sold.

## Cookies and local storage

The public site does not require an account. The admin dashboard stores an access token in local storage on that device so an administrator can stay signed in.

## Contact

Questions about this draft can be sent to the email address published in the site footer. That address may itself be a placeholder until company settings are updated.
"""

TERMS = """## Placeholder terms

These terms are a demonstration draft. They are not a substitute for a legal agreement. Have counsel review them before production use.

## Using the site

You may browse the public pages and submit a project inquiry or job application. Do not misuse the forms, attempt to access the admin dashboard without authorization, or upload files you do not have the right to share.

## Sample content

Statistics, client marks, testimonials, case studies, products, and leadership profiles may be placeholders. They are not representations of verified clients, revenue, or employees until the sample labels are removed by an administrator.

## Inquiries

Submitting a form does not create a contract for services. A project begins only under a separate written agreement.

## Intellectual property

The site design, copy, and sample product names are provided for this demonstration. Third-party photographs are used as temporary stock imagery and remain subject to their own licenses.

## Contact

Use the email address in the footer for questions about these draft terms.
"""


def default_settings() -> dict:
    return {
        "company_name": "FutureSolutionAI",
        "legal_name": "FutureSolutionAI",
        "tagline": "Software for companies that intend to last.",
        "description": "FutureSolutionAI is a software studio. We design, build, and look after digital products and operational systems for organizations that need the work to hold up after launch.",
        "footer_blurb": "A software studio for custom products, platforms, and the long life of a system after it ships.",
        "demo_notice": "Demonstration website. Statistics, client marks, testimonials, project stories, products, and leadership profiles are placeholders until real company information is added in the admin.",
        "email": "hello@example.com",
        "phone": "+0 000 000 0000",
        "address": "Office address placeholder — update this in company settings",
        "hours": "Hours placeholder",
        "contact_is_placeholder": True,
        "socials": {"linkedin": "", "x": "", "github": "", "facebook": "", "instagram": "", "youtube": ""},
        "hero": {
            "eyebrow": "Software development and IT solutions",
            "headline": "Software crafted for companies that intend to last.",
            "highlight": "intend to last",
            "description": "FutureSolutionAI designs, engineers, and looks after digital products for organizations that need more than a launch. We stay from the first architecture decision through the years of operation that follow.",
            "primary_label": "Explore services",
            "primary_href": "/services",
            "secondary_label": "Start a project",
            "secondary_href": "/contact",
            "image_url": photo("photo-1497366216548-37526070297c"),
        },
        "stats": [
            {"label": "Years of experience", "value": 12, "suffix": "+", "prefix": "", "is_placeholder": True},
            {"label": "Completed projects", "value": 180, "suffix": "+", "prefix": "", "is_placeholder": True},
            {"label": "Global clients", "value": 40, "suffix": "+", "prefix": "", "is_placeholder": True},
            {"label": "Team members", "value": 90, "suffix": "+", "prefix": "", "is_placeholder": True},
            {"label": "Client satisfaction", "value": 98, "suffix": "%", "prefix": "", "is_placeholder": True},
        ],
        "clients": [
            {"name": "Northline", "is_placeholder": True},
            {"name": "Harbor & Co.", "is_placeholder": True},
            {"name": "Fieldnote", "is_placeholder": True},
            {"name": "Lumen District", "is_placeholder": True},
            {"name": "Bright Parcel", "is_placeholder": True},
            {"name": "Oak Metric", "is_placeholder": True},
            {"name": "Sable Health", "is_placeholder": True},
            {"name": "Kindred Campus", "is_placeholder": True},
        ],
        "technologies": [
            {"category": "Frontend", "items": ["React", "TypeScript", "Next.js", "Vue", "Tailwind CSS"]},
            {"category": "Backend", "items": ["Node.js", "Python", "Java", ".NET", "Go"]},
            {"category": "Mobile Development", "items": ["Swift", "Kotlin", "React Native", "Flutter"]},
            {"category": "Database", "items": ["PostgreSQL", "MongoDB", "MySQL", "Redis"]},
            {"category": "Cloud & DevOps", "items": ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"]},
            {"category": "AI & Machine Learning", "items": ["Python", "PyTorch", "TensorFlow", "LangChain", "OpenAI"]},
        ],
        "gallery": [
            {"url": photo("photo-1497366811353-6870744d04b2"), "caption": "Studio interior placeholder", "is_placeholder": True},
            {"url": photo("photo-1522071820081-009f0129c71c"), "caption": "Collaboration placeholder", "is_placeholder": True},
            {"url": photo("photo-1600880292203-757bb62b4baf"), "caption": "Working session placeholder", "is_placeholder": True},
            {"url": photo("photo-1556761175-5973dc0f32e7"), "caption": "Conversation placeholder", "is_placeholder": True},
            {"url": photo("photo-1517245386807-bb43f82c33c4"), "caption": "Workshop placeholder", "is_placeholder": True},
            {"url": photo("photo-1542744173-8e7e53415bb0"), "caption": "Review placeholder", "is_placeholder": True},
        ],
        "culture_points": [
            {"title": "Write the decision down", "description": "Tradeoffs belong in the open, where the next person can find them."},
            {"title": "Ship in slices", "description": "A thin release that is real teaches more than a thick plan that is not."},
            {"title": "Stay for the second year", "description": "Maintenance, operations, and the awkward edge cases are part of the craft."},
            {"title": "Respect the user’s day", "description": "Software is finished when someone’s actual work gets lighter."},
        ],
        "about": {
            "mission": "Build software that organizations can run, change, and trust after the project team has gone home.",
            "vision": "A studio known for calm delivery and systems that still make sense years later.",
            "story_title": "A studio built around the life of a system",
            "story": [
                "FutureSolutionAI exists for organizations that have outgrown a template and are not interested in a science project. The work is custom software, product design, and the operational care that follows a launch.",
                "We start by naming the record the system must own and the exceptions the business already knows by heart. Estimates come after that conversation, not before it.",
                "This about text is editable in company settings. Treat it as starter copy until the real company story replaces it.",
            ],
            "values": [
                {"title": "Clarity", "description": "Say what the system will not do. Scope is a kindness."},
                {"title": "Craft", "description": "Interfaces, APIs, and operations are one design."},
                {"title": "Partnership", "description": "The client’s operators are part of the team, not an audience."},
                {"title": "Continuity", "description": "Leave the system in a state the next team can inherit."},
            ],
        },
        "homepage_copy": {
            "services_eyebrow": "Services",
            "services_title": "What we design, build, and keep running",
            "services_text": "Ten practices, one standard: software that fits the operation and can be looked after.",
            "industries_eyebrow": "Industries",
            "industries_title": "Domain context, not a generic playbook",
            "industries_text": "The industry changes the constraints. The discipline of the work does not.",
            "products_eyebrow": "Products",
            "products_title": "Software we productize",
            "products_text": "Platforms shaped on client work, then offered as products when the pattern is proven.",
            "products_notice": "These products are sample entries for the demonstration site.",
            "tech_eyebrow": "Technology",
            "tech_title": "Tools we use with intent",
            "tech_text": "The stack follows the problem. These are the tools we reach for most often.",
            "projects_eyebrow": "Selected work",
            "projects_title": "Stories from the studio",
            "projects_text": "A few sample engagements, written so the shape of the work is visible.",
            "projects_notice": "Project stories are sample case studies, not verified client engagements.",
            "team_eyebrow": "Leadership",
            "team_title": "The seats accountable for the work",
            "team_text": "Add real executives here when names, biographies, and portraits are ready.",
            "team_notice": "These profiles are placeholders. Portraits are stock photographs, not employees of FutureSolutionAI.",
            "culture_eyebrow": "Studio",
            "culture_title": "How the work is meant to feel",
            "culture_text": "A few habits we hire for, and a gallery waiting for real studio photography.",
            "culture_notice": "Gallery photographs are stock images until real studio photography is added.",
            "testimonials_eyebrow": "Clients",
            "testimonials_title": "In their words",
            "testimonials_notice": "Testimonials are sample copy until real client quotes are provided.",
            "resources_eyebrow": "Resources",
            "resources_title": "Notes from the practice",
            "resources_text": "Essays, briefs, and studio news. Sample writing until the editorial calendar is real.",
            "clients_eyebrow": "Partnerships",
            "clients_title": "Marks reserved for real clients",
            "clients_notice": "The names below are placeholder marks. They are not clients of FutureSolutionAI.",
            "stats_notice": "These figures are illustrative placeholders for layout. Replace them with verified company metrics before publishing.",
            "careers_eyebrow": "Careers",
            "careers_title": "Join the team",
            "careers_text": "We hire people who care about the second year of a product as much as the first release.",
            "contact_eyebrow": "Start a project",
            "contact_title": "Tell us what you are building",
            "contact_text": "Share a little context. We will reply with a clear next step — a scoping conversation, a referral, or a no if we are the wrong studio.",
        },
        "careers_intro": "Sample openings are listed so the hiring flow can be reviewed. Edit each role, or unpublish it, before inviting applications from real candidates.",
        "legal": {"privacy": PRIVACY, "terms": TERMS},
        "seo": {
            "title": "FutureSolutionAI — Software development and IT solutions",
            "description": "FutureSolutionAI designs, builds, and looks after custom software, web and mobile products, and operational platforms.",
            "keywords": "software development, custom software, web applications, IT solutions, FutureSolutionAI",
        },
        "is_sample": True,
    }


export interface Service {
    number: string;
    division: string;
    title: string;
    description: string;
    link: string;
    icon: string;
    image: string;
    className: string;
  }
  
  export const services: Service[] = [
    {
      number: "01",
      division: "CARE SERVICES",
      title: "Respite Care",
      description:
        "Compassionate respite care for children with autism and other special needs, giving families and caregivers valuable time and support.",
      link: "Discover respite care",
      icon: "♡",
      image:
        "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=900&q=85",
      className: "care-card",
    },
    {
      number: "02",
      division: "CARE SERVICES",
      title: "Specialised Childcare",
      description:
        "Supportive childcare that recognises the individual needs, abilities and developmental journeys of children with autism and other special needs.",
      link: "Explore childcare",
      icon: "✿",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
      className: "child-card",
    },
    {
      number: "03",
      division: "LOGISTICS & TRANSPORTATION",
      title: "General Logistics",
      description:
        "Reliable goods transportation, deliveries and logistics solutions for individuals and businesses across Nigeria.",
      link: "Explore logistics",
      icon: "↗",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85",
      className: "logistics-card",
    },
    {
      number: "04",
      division: "LOGISTICS & TRANSPORTATION",
      title: "Passenger Transportation",
      description:
        "Dependable passenger transportation services connecting people to their destinations safely and conveniently.",
      link: "Explore transportation",
      icon: "✳",
      image:
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85",
      className: "transport-card",
    },
  ];
  
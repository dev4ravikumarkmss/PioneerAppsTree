
export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
}

export interface NavLink {
  name: string;
  href: string;
}

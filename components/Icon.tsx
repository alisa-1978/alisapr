import {
  Megaphone, ShieldCheck, Mic, PartyPopper, Sparkles, Target, Search, MessageCircleQuestion, Bot,
  MonitorSmartphone, LineChart, HeartPulse, ShoppingBag, Landmark, Cpu, Building2, CalendarRange, Clapperboard, MessagesSquare, Crosshair, Palette, Gauge, Code2, Cloud, WandSparkles, LayoutTemplate, ChartNoAxesCombined, Layers, KeyRound, PencilRuler, Wallet, GraduationCap, Trophy, Hotel, Plane, Shirt, UtensilsCrossed, Gift, Car, Fuel, RadioTower, Leaf, Award, Camera, Video, Star, type LucideProps,
} from "lucide-react";

const map = {
  Megaphone, ShieldCheck, Mic, PartyPopper, Sparkles, Target, Search, MessageCircleQuestion, Bot,
  MonitorSmartphone, LineChart, HeartPulse, ShoppingBag, Landmark, Cpu, Building2, CalendarRange, Clapperboard, MessagesSquare, Crosshair, Palette, Gauge, Code2, Cloud, WandSparkles, LayoutTemplate, ChartNoAxesCombined, Layers, KeyRound,
  PencilRuler, Wallet, GraduationCap, Trophy, Hotel, Plane, Shirt, UtensilsCrossed, Gift, Car, Fuel, RadioTower, Leaf, Award, Camera, Video, Star,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Sparkles;
  return <C strokeWidth={1.6} {...props} />;
}

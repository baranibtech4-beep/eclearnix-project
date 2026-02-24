import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar, MapPin, Users, ArrowRight, Sparkles } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface FeaturedEvent {
  id: string;
  title: string;
  short_description: string | null;
  start_date: string;
  location: string | null;
  is_online: boolean;
  is_free: boolean;
  image_url: string | null;
  registration_count: number;
  category_id: string | null;
  categories?: { name: string } | null;
}

const EVENT_THUMBNAILS = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop",
  "https://images.unsplash.com/photo-1591115765373-5207764f72e4?w=600&h=300&fit=crop",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=300&fit=crop",
  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=300&fit=crop",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=300&fit=crop",
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=300&fit=crop",
];

const FeaturedEventsSection = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<FeaturedEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase
        .from("events")
        .select("id, title, short_description, start_date, location, is_online, is_free, image_url, registration_count, category_id, categories(name)")
        .eq("status", "published")
        .order("registration_count", { ascending: false })
        .limit(6);

      setEvents(data || []);
      setLoading(false);
    };
    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-10">
            <div className="h-8 w-40 bg-muted animate-pulse rounded" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-72 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (events.length === 0) {
    return (
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Coming Soon
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3">Featured Events</h2>
          <p className="text-muted-foreground mb-6">No events published yet. Be the first to create one!</p>
          <Button onClick={() => navigate("/events/create")} className="bg-primary text-primary-foreground">
            Create an Event <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Trending Now
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
              Featured Events
            </h2>
          </div>
          <Button
            variant="ghost"
            className="text-primary font-semibold hidden sm:flex"
            onClick={() => navigate("/events")}
          >
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </motion.div>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {events.map((event, i) => (
              <CarouselItem key={event.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card
                    className="group cursor-pointer overflow-hidden border-border hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
                    onClick={() => navigate(`/events/${event.id}`)}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={event.image_url || EVENT_THUMBNAILS[i % EVENT_THUMBNAILS.length]}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-3 left-3 flex gap-2">
                        {event.is_free ? (
                          <Badge className="bg-primary text-primary-foreground text-xs">Free</Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">Paid</Badge>
                        )}
                        {event.is_online ? (
                          <Badge variant="outline" className="bg-card/80 text-xs">Online</Badge>
                        ) : (
                          <Badge variant="outline" className="bg-card/80 text-xs">In-Person</Badge>
                        )}
                        {event.categories?.name && (
                          <Badge variant="outline" className="bg-card/80 text-xs">{event.categories.name}</Badge>
                        )}
                      </div>
                    </div>

                    <CardContent className="p-4 space-y-3">
                      <h3 className="font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {event.short_description || "No description available."}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {format(new Date(event.start_date), "MMM d, yyyy")}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {event.is_online ? "Online" : event.location || "TBA"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {event.registration_count}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4" />
          <CarouselNext className="hidden md:flex -right-4" />
        </Carousel>

        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" onClick={() => navigate("/events")}>
            View All Events
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEventsSection;

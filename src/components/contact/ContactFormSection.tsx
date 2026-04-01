import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const CONTACT_CARDS = [
  { icon: Mail, value: "hello@atelier.com", label: "Email Address" },
  { icon: Phone, value: "+1 416 555 0198", label: "Phone Number" },
  { icon: MapPin, value: "Canada, Toronto", label: "Location" },
] as const;

export default function ContactFormSection() {
  return (
    <section className="bg-background py-10 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-3">
          {CONTACT_CARDS.map(({ icon: Icon, value, label }) => (
            <article key={label} className="rounded-xl border border-foreground/10 bg-white p-5 text-center shadow-sm">
              <span className="mx-auto inline-flex h-9 w-9 items-center justify-center rounded-md bg-foreground text-white">
                <Icon className="h-4 w-4" />
              </span>
              <p className="mt-3 text-base font-semibold text-foreground">{value}</p>
              <p className="text-sm text-foreground/55">{label}</p>
            </article>
          ))}
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-xl border border-foreground/10">
            <Image
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80"
              alt="Contact fashion"
              width={900}
              height={980}
              className="h-full min-h-[380px] w-full object-cover"
            />
          </div>

          <div className="rounded-xl border border-foreground/10 bg-white p-5 shadow-sm sm:p-6">
            <form className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">First Name</label>
                  <input className="w-full rounded-md border border-foreground/12 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-foreground/35 focus:border-primary" placeholder="Nasir" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Last Name</label>
                  <input className="w-full rounded-md border border-foreground/12 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-foreground/35 focus:border-primary" placeholder="Nawaz" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                  <input type="email" className="w-full rounded-md border border-foreground/12 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-foreground/35 focus:border-primary" placeholder="test@mail.com" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Phone No</label>
                  <input className="w-full rounded-md border border-foreground/12 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-foreground/35 focus:border-primary" placeholder="+123 456 789 00" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Subject</label>
                <input className="w-full rounded-md border border-foreground/12 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-foreground/35 focus:border-primary" placeholder="Enquiry..." />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
                <textarea
                  rows={5}
                  className="w-full resize-none rounded-md border border-foreground/12 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-foreground/35 focus:border-primary"
                  placeholder="Enter message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

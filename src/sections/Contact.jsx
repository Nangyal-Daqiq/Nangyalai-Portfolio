import TitleHeader from "../components/TitleHeader";
import ContactExperience from "../components/ContactExperience";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., send data to an API or email service)

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      // Reset form after submission
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.log("EMAILJS ERROR,", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get In Touch With Me"
          sub="📬 Contact Information"
        />

        <div className="grid-12-cols mt-16">
          {/* Left: Contact Form */}
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
                ref={formRef}
              >
                <div>
                  <label className="text-white-50 font-semibold" htmlFor="name">
                    Name
                  </label>
                  <input
                    className="input rounded-md px-4 py-2 bg-white-5 text-white-90 border-none focus:outline-none"
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <label
                    className="text-white-50 font-semibold mt-8"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className="input rounded-md px-4 py-2 bg-white-5 text-white-90 border-none focus:outline-none"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <label
                    className="text-white-50 font-semibold mt-8"
                    htmlFor="message"
                  >
                    Message
                  </label>
                  <textarea
                    className="input rounded-md px-4 py-2 bg-white-5 text-white-90 border-none focus:outline-none resize-none"
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Type your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" disabled={loading}>
                  <div className="cta-button group">
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "Sending..." : "Send Message"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                  </div>
                </button>
              </form>
            </div>
          </div>
          {/* Right: 3D Experience Placeholder */}
          <div className="xl:col-span-7 min-h-96">
            <div className="h-full w-full bg-[#cd7c2e] hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

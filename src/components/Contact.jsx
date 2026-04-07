import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_2oesvq3",
        "template_daxwnwx",
        form.current,
        "WSJtc9ZlYwNN1teW2"
      )
      .then(
        () => {
          alert("Message sent successfully 🚀");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          alert("Failed to send ❌");
          console.log(error);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="mt-20 text-center">

      <h2 className="text-3xl font-bold mb-10 text-gray-200">
        Get In <span className="text-gray-200">Touch</span>
      </h2>

      <div className="flex flex-col md:flex-row justify-center gap-10 max-w-5xl mx-auto">

        {/* Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="flex flex-col gap-4 w-full md:w-1/2"
        >
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            className="p-3 bg-gray-800 text-white rounded outline-none focus:ring-2 focus:ring-gray-200"
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            className="p-3 bg-gray-800 text-white rounded outline-none focus:ring-2 focus:ring-gray-200"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            className="p-3 bg-gray-800 text-white rounded outline-none focus:ring-2 focus:ring-gray-200"
            rows="5"
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="bg-gray-100 hover:bg-blue-500 text-black py-2 rounded transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Info */}
        <div className="text-left md:w-1/2">
          <p className="text-gray-400 mb-4">
            <i> Open to full-time opportunities. Feel free to connect.</i>
          </p>

          <p className="mb-1">
            <a href="mailto:amanagrahari440@gmail.com" className="hover:text-blue-500">
              amanagrahari440@gmail.com
            </a>
          </p>

          <p className="mb-4">
            <a href="tel:+918604575299" className="hover:text-blue-500">
              Phone: +91-8604575299
            </a>
          </p>

          <div className="flex gap-4 text-2xl">
            <a href="https://github.com/Amanagrahari08" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/aman-agrahari-a99a1724b/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              <FaLinkedin />
            </a>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Contact;
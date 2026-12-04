const h = React.createElement;
const { motion, useScroll, useSpring, useMotionValue, useTransform } = window.Motion;

function Tilt({ children, delay = 0 }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [14, -14]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-14, 14]), { stiffness: 200, damping: 18 });
  const onMove = e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5); };
  return h(motion.div, {
    className: "card", style: { rotateX: rx, rotateY: ry }, onMouseMove: onMove,
    onMouseLeave: () => { x.set(0); y.set(0); },
    initial: { opacity: 0, y: 50 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, delay }
  }, children);
}

const Reveal = ({ children, delay = 0 }) => h(motion.div, {
  initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay }
}, children);

function App() {
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const words = ["Java", "Full", "Stack", "Developer"];
  return h("div", null,
    h(motion.div, { id: "prog", style: { scaleX: prog } }),
    h("nav", null, h("b", null, "{ " + ME.name.split(" ")[0] + " }"),
      h("div", null, ["About", "Skills", "Projects", "Experience", "Contact"].map(s => h("a", { key: s, href: "#" + s }, s)))),

    h("section", { id: "home" },
      h(motion.p, { className: "tag", initial: { opacity: 0 }, animate: { opacity: 1 } }, "Hello, I’m"),
      h("h1", null,
        h(motion.span, { initial: { opacity: 0, y: 60, rotateX: -60 }, animate: { opacity: 1, y: 0, rotateX: 0 }, transition: { duration: 0.8 }, style: { display: "block" } }, ME.name),
        h("span", { className: "grad", style: { display: "block" } },
          words.map((w, i) => h(motion.span, { key: w, style: { display: "inline-block", marginRight: "0.25em" }, initial: { opacity: 0, y: 60, rotateX: -80 }, animate: { opacity: 1, y: 0, rotateX: 0 }, transition: { duration: 0.7, delay: 0.3 + i * 0.12 } }, w)))),
      h(Reveal, { delay: 0.8 }, h("p", { className: "lead" }, ME.intro)),
      h(Reveal, { delay: 1 }, h("div", null,
        h(motion.a, { className: "btn p", href: "#Projects", whileHover: { scale: 1.07 }, whileTap: { scale: 0.95 } }, "View my work"),
        h(motion.a, { className: "btn", href: "#Contact", whileHover: { scale: 1.07 }, whileTap: { scale: 0.95 } }, "Contact me")))),

    h("section", { id: "About" },
      h(Reveal, null, h("h2", null, "About ", h("span", { className: "grad" }, "me"))),
      h(Reveal, { delay: 0.1 }, h("p", { className: "lead", style: { marginTop: 0 } },
        "I'm a Full Stack Developer with 1+ year of professional experience in building web applications and integrating REST APIs. Currently focused on Java Full Stack development, I work with Java, Spring Boot, Hibernate, Spring Security, MySQL, and React. I've built hands-on projects using Spring Security with JWT, MySQL, and Docker, and enjoy developing scalable applications while continuously improving my technical skills."))),

    h("section", { id: "Skills" },
      h(Reveal, null, h("h2", null, "Tech ", h("span", { className: "grad" }, "Skills"))),
      h("div", { className: "grid" }, SKILLS.map(([t, d, p], i) =>
        h(Tilt, { key: t, delay: i * 0.1 }, h("h3", null, t), h("p", null, d),
          h("div", { className: "bar" }, h(motion.i, { initial: { width: 0 }, whileInView: { width: p + "%" }, viewport: { once: true }, transition: { duration: 1.2, delay: 0.3 } })))))),

    h("section", { id: "Projects" },
      h(Reveal, null, h("h2", null, "Featured ", h("span", { className: "grad" }, "Projects"))),
      h("div", { className: "grid" }, PROJECTS.map(([t, d, tags], i) =>
        h(Tilt, { key: t, delay: i * 0.1 }, h("h3", null, t), h("p", null, d),
          h("div", { className: "chips" }, tags.map(x => h("span", { key: x }, x))))))),

    h("section", { id: "Experience" },
      h(Reveal, null, h("h2", null, h("span", { className: "grad" }, "Experience"))),
      h("div", { className: "tl" }, JOBS.map(([d, t, x], i) =>
        h(motion.div, { key: t, initial: { opacity: 0, x: -40 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { delay: i * 0.15, duration: 0.6 } },
          h("small", null, d), h("h3", null, t), h("p", { style: { color: "var(--mut)" } }, x))))),

    h("section", { id: "Contact", style: { alignItems: "center", textAlign: "center" } },
      h(Reveal, null, h("h2", null, "Let’s build something ", h("span", { className: "grad" }, "together"))),
      h(Reveal, { delay: 0.1 }, h("p", { className: "lead" }, "Have an idea or an opportunity? I'm always open to connecting, collaborating, and exploring new opportunities in Java Full Stack Development.")),
      h(Reveal, { delay: 0.2 }, h("div", null,
        h(motion.a, { className: "btn p", href: "mailto:" + ME.email, whileHover: { scale: 1.08, rotate: -2 } }, "Email"),
        h(motion.a, { className: "btn", href: ME.github, target: "_blank", rel: "noopener", whileHover: { scale: 1.08, rotate: 2 } }, "GitHub"),
        h(motion.a, { className: "btn", href: ME.linkedin, target: "_blank", rel: "noopener", whileHover: { scale: 1.08, rotate: -2 } }, "LinkedIn")))),

    h("footer", null, "© 2026 " + ME.name + " · Built with React & Framer Motion."));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(React.Fragment, null, h(Scene), h(App)));

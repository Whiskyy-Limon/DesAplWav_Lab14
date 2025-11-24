export const metadata = {
  title: "Contacto | Portafolio de Sergio Reyes Guerra",
  description: "Página de contacto del portafolio de Sergio Reyes Guerra.",
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold mb-6">Contacto</h1>

      <p className="text-gray-300 mb-6">
        Puedes ponerte en contacto conmigo a través de los siguientes medios:
      </p>

      <ul className="space-y-3">
        <li>
          <strong>Email:</strong>{" "}
          <a className="underline" href="mailto:sergio@gmail.com">
            sergio@gmail.com
          </a>
        </li>
        <li>
          <strong>LinkedIn:</strong>{" "}
          <a
            className="underline"
            href="https://linkedin.com/in/sergio"
            target="_blank"
          >
            linkedin.com/in/sergio
          </a>
        </li>
        <li>
          <strong>GitHub:</strong>{" "}
          <a
            className="underline"
            href="https://github.com/sergio"
            target="_blank"
          >
            github.com/sergio
          </a>
        </li>
      </ul>
    </main>
  );
}

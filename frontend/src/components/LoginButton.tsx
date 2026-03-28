const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

export function LoginButton() {
  return (
    <a
      href={`${API_BASE}/auth/patreon`}
      className="inline-flex items-center gap-3 rounded-lg bg-[#FF424D] px-6 py-3 text-white font-semibold text-base hover:bg-[#e03540] transition-colors shadow-md"
    >
      <PatreonIcon />
      Login with Patreon
    </a>
  );
}

function PatreonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="white"
    >
      <path d="M14.82 2.41c3.96 0 7.18 3.24 7.18 7.21 0 3.96-3.22 7.18-7.18 7.18-3.97 0-7.21-3.22-7.21-7.18 0-3.97 3.24-7.21 7.21-7.21M2 21.6h3.5V2.41H2V21.6z" />
    </svg>
  );
}

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-auto border-t bg-white py-3 dark:bg-card">
      <div className="container flex flex-wrap items-center justify-center gap-4 text-center text-sm sm:justify-between">
        <p>&copy; 2025 Next Frontend Starter. All rights reserved.</p>
        <ul className="flex gap-4">
          <li>
            <Link
              href="/privacy-policy"
              className="text-muted-foreground hover:text-primary"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/terms-of-service"
              className="text-muted-foreground hover:text-primary"
            >
              Terms of Service
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;

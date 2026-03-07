const Footer = () => {
  return (
    <footer className="mt-12 pt-8 border-t border-gray-200">
      <div className="text-center text-sm text-gray-600">
        <p className="mb-2">
          Developed by{' '}
          <a
            href="https://phptutorialpoints.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-purple-600 hover:text-pink-600 transition"
          >
            Umang Prajapati
          </a>
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="https://phptutorialpoints.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-pink-600 transition"
          >
            Portfolio
          </a>
          <span className="text-gray-400">•</span>
          <a
            href="https://github.com/umang48/expense-tracker"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-pink-600 transition"
          >
            GitHub
          </a>
          <span className="text-gray-400">•</span>
          <a
            href="https://expense-tracker.phptutorialpoints.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-pink-600 transition"
          >
            Live Demo
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

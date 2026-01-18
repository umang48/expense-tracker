const Header = () => {
  return (
    <header className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="text-5xl">💸</div>
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
          Expense Tracker
        </h1>
      </div>
      <p className="text-gray-600 mt-2">Track your income and expenses with ease</p>
    </header>
  );
};

export default Header;

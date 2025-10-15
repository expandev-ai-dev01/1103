/**
 * @component Header
 * @summary Application header with navigation
 * @domain core
 * @type layout-component
 * @category navigation
 */
export const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary-600">TODO List App</h1>
          <nav>
            <ul className="flex gap-6">
              <li>
                <a href="/" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Home
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

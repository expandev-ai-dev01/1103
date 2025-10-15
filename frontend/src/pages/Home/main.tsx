/**
 * @page HomePage
 * @summary Welcome page with application introduction
 * @domain core
 * @type landing-page
 * @category public
 */
export const HomePage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to TODO List App</h1>
        <p className="text-xl text-gray-600">
          Organize your tasks efficiently and boost your productivity
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-primary-600 text-3xl mb-4">📝</div>
          <h3 className="text-lg font-semibold mb-2">Create Tasks</h3>
          <p className="text-gray-600">
            Add tasks with title, description, due date, and priority level
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-primary-600 text-3xl mb-4">✅</div>
          <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
          <p className="text-gray-600">Monitor your task completion and stay on top of deadlines</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-primary-600 text-3xl mb-4">🎯</div>
          <h3 className="text-lg font-semibold mb-2">Prioritize</h3>
          <p className="text-gray-600">Set priority levels to focus on what matters most</p>
        </div>
      </div>

      <div className="text-center">
        <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default HomePage;

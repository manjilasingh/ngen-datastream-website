const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/5 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-20">
            <div className="flex space-x-8">
              <a 
                href="#features" 
                className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-gray-800"
              >
                Features
              </a>
              <a 
                href="#docs" 
                className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-gray-800"
              >
                Docs
              </a>
              <a 
                href="https://github.com/CIROH-UA/ngen-datastream" 
                className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-gray-800"
              >
                Source Code
              </a>
              <a 
                href="#aws-s3-explorer" 
                className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-gray-800"
              >
                AWS S3 Explorer
              </a>
            </div>
          </div>
        </nav>
      </header>
    );
};
export default Header;
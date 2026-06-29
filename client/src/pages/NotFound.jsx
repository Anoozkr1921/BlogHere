function NotFound() {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-red-500">404</h1>
          <p className="mt-4 text-xl text-gray-600">
            Oops! Page not found.
          </p>
        </div>
      </div>
    );
  }
  
  export default NotFound;
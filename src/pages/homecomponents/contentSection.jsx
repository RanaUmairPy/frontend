import React from "react";

function ContentSection() {
  return (
    <section className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        Featured Content
      </h3>
      <p className="text-gray-600">
        This is a sample content section. You can add cards, lists, or other
        components here to display dynamic content, such as recent posts,
        user activity, or featured items.
      </p>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gray-100 p-4 rounded-md">
          <h4 className="text-lg font-medium text-gray-700">Item 1</h4>
          <p className="text-sm text-gray-500">
            Description of the first featured item.
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded-md">
          <h4 className="text-lg font-medium text-gray-700">Item 2</h4>
          <p className="text-sm text-gray-500">
            Description of the second featured item.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ContentSection;
export const Heading = ({ children }: any) => (
  <h1 className="text-3xl md:text-5xl font-bold text-primary">
    {children}
  </h1>
);

export const SubHeading = ({ children }: any) => (
  <h2 className="text-xl md:text-2xl font-semibold text-gray-700">
    {children}
  </h2>
);

export const Text = ({ children }: any) => (
  <p className="text-gray-600 leading-relaxed">
    {children}
  </p>
);
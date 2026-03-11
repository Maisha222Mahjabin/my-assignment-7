const StatCard = ({ title, count, gradientClass, asset }) => {
  const getColors = () => {
    if (gradientClass.includes('indigo')) {
      return 'rgba(79, 70, 229, 0.7)'; // Purple for In-Progress
    } else {
      return 'rgba(16, 185, 129, 0.7)'; // Green for Resolved
    }
  };

  return (
    <div 
      className="flex shadow-lg text-white w-full max-w-[350px] sm:max-w-[750px] h-[200px] rounded-lg overflow-hidden"
      style={{
        backgroundColor: getColors()
      }}
    >
      {/* Left side with vector */}
      <div 
        className="w-1/3 h-full"
        style={{
          backgroundImage: `url(${asset})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundBlend: 'multiply'
        }}
      />
      
      {/* Middle content area */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <h3 className="text-sm sm:text-lg font-medium opacity-90 mb-2 sm:mb-4">{title}</h3>
        <p className="text-3xl sm:text-6xl font-bold">{count}</p>
      </div>
      
      {/* Right side with vector */}
      <div 
        className="w-1/3 h-full"
        style={{
          backgroundImage: `url(${asset})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundBlend: 'multiply',
          transform: 'scaleX(-1)'
        }}
      />
    </div>
  );
};

export default StatCard;

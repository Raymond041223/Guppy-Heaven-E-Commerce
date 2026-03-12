import DarkBackgroundOcean from "../../assets/images/background-guppy.png";

    const HomeBackground = ({ children }) => {
  return (
    <div
      className="home-bg min-h-screen bg-cover bg-center relative px-4 py-20 text-center overflow-hidden rounded-lg"
      style={{ backgroundImage: `url(${DarkBackgroundOcean})` }}
    >
      {children}
    </div>
  );
};

export default HomeBackground;
const SocialIcon = ({ icon }) => {
  return (
    <a href="#" className="social-icon">
      <i className={`fab fa-${icon}`}></i>
    </a>
  );
};

export default SocialIcon;

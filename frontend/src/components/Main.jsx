import { useState, useEffect,useRef } from "react";
import "./styles.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { assets } from "../assets/assets.js";
import { Link } from "react-router-dom";
import Lottie from 'react-lottie';
import animationData1 from "../assets/animationData1.json";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from 'react-router-dom';
import { useUser, SignInButton } from '@clerk/clerk-react';
import LottieReact from 'lottie-react';
import owlsAnimation from '../assets/owls.json';
import trainAnimation from '../assets/plane.json';
import reviewAnimation from '../assets/Review.json';
function Travel() {
    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: animationData1,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid slice'
        }
      };
    // 1. Inside your Travel component, before the return statement:
const videoRefs = useRef([]);
const navigate = useNavigate();
const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  pauseOnHover: true
};
const { isSignedIn } = useUser();
  const [videoSrc, setVideoSrc] = useState(assets.video1);
  const [showOwls, setShowOwls] = useState(false);
const [pendingPackage, setPendingPackage] = useState(null);
const [showTrain, setShowTrain] = useState(false);
const [showReview, setShowReview] = useState(false);
const [selectedItem, setSelectedItem] = useState(null);
const [selectedItemWiki, setSelectedItemWiki] = useState('');
const [wikiLoading, setWikiLoading] = useState(false);
  // Handle scroll reset (window.onscroll)
  useEffect(() => {
    const handleScroll = () => {
      setMenuActive(false);
      setSearchActive(false);
      setLoginActive(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const videos = [
  assets.video1,
  assets.video2,
  assets.video3,
  assets.video4,
  assets.video5,
  assets.video6,
];

const handleBookNow = (pkg) => {
  setPendingPackage(pkg);
  setShowOwls(true);
  setTimeout(() => {
    setShowOwls(false);
    navigate('/booking-details', { state: { package: pkg } });
  }, 2500);
};


  return (
    <>
     
    
      {/* HOME */}
      <section className="home" id="home">
        <div className="content">
          <h3>adventure is worthwhile</h3>
          <p>Discover new places with us, Adventure awaits</p>
          <button onClick={() => navigate('/gallery')} className="btn">Discover more...</button>
        </div>

        <div className="controls">
          {videos.map((video, index) => (
            <span
              key={index}
              className={`vid-btn ${videoSrc === video ? "active" : ""}`}
              onClick={() => setVideoSrc(video)}
            ></span>
          ))}
        </div>

        <div className="video-container">
          <video
            src={videoSrc}
            id="video-slider"
            loop
            autoPlay
            muted
          ></video>
        </div>
      </section>
      
    <section className="packages" id="packages">
        <h1 className="space-x-2 font-bold heading">
            <span>P</span>
            <span>A</span>
            <span>C</span>
            <span>K</span>
            <span>A</span>
            <span>G</span>
            <span>E</span>
            <span>S</span>
        </h1>
        <div className="flex flex-wrap items-stretch justify-center gap-6 box-container">
    <div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
        <img src={assets.Dehradun} alt="" className="object-cover w-full h-64" />
        <div className="flex flex-col flex-grow p-6 content">
            <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Dehradun</h3>
            <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
                Also known as the 'Adobe of Drona', Dehradun has always been an important center for Garhwal rulers which was captured by the British.
                The headquarters of many National Institutes and Organizations like ONGC, Survey Of India, Forest Research Institute, Indian Institute of Petroleum etc are located in the city.
            </p>
            <div className="py-2 text-xl text-orange-500 stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
            </div>
            <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 9999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 12999.00</span></div>
            {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Dehradun', price: 9999, category: 'Swadeshi', description: 'Also known as the Adobe of Drona, Dehradun has always been an important center for Garhwal rulers. Home to ONGC, Survey of India, Forest Research Institute and Indian Institute of Petroleum.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
        </div>
    </div>

    <div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
        <img src={assets.Rudraprayag} alt="" className="object-cover w-full h-64" />
        <div className="flex flex-col flex-grow p-6 content">
            <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Rudraprayag</h3>
            <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
                While the town is known for revered temples and pristine natural beauty, the presence of two separate routes for Badrinath (around 150 km away) and Kedarnath Dham (around 50 km away)
                from Rudraprayag make it an important destination for religious tourism, attracting tourists and devotees throughout the year.
            </p>
            <div className="py-2 text-xl text-orange-500 stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
            </div>
            <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 15999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 19999.00</span></div>
            {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Rudraprayag', price: 15999, category: 'Swadeshi', description: 'Known for revered temples and pristine natural beauty, gateway to both Badrinath and Kedarnath Dham, attracting tourists and devotees throughout the year.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
        </div>
    </div>

    <div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
        <img src={assets.Badrinath} alt="" className="object-cover w-full h-64" />
        <div className="flex flex-col flex-grow p-6 content">
            <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Badrinath Temple</h3>
            <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
                Badarinath or Badarinarayana Temple is a Hindu temple dedicated to Vishnu. It is situated in the town of Badrinath in Uttarakhand, India. The temple is also one of the 108 Divya Desams dedicated to Vishnu.
            </p>
            <div className="py-2 text-xl text-orange-500 stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
            </div>
            <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 24999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 27999.00</span></div>
            {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Badrinath Temple', price: 24999, category: 'Swadeshi', description: 'A Hindu temple dedicated to Vishnu, situated in the town of Badrinath in Uttarakhand. One of the 108 Divya Desams dedicated to Vishnu.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
        </div>
    </div>

    <div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
        <img src={assets.Uttarkashi} alt="" className="object-cover w-full h-64" />
        <div className="flex flex-col flex-grow p-6 content">
            <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Gangotri</h3>
            <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
                It is a Hindu pilgrim town on the banks of the river Bhagirathi – the origin of the river Ganges. The town is located on the Greater Himalayan Range, at a height of 3,100 metres (10,200 ft).
            </p>
            <div className="py-2 text-xl text-orange-500 stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
            </div>
            <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 19999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 23999.00</span></div>
            {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Gangotri', price: 19999, category: 'Swadeshi', description: 'A Hindu pilgrim town on the banks of river Bhagirathi, the origin of the Ganges. Located on the Greater Himalayan Range at a height of 3,100 metres.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
        </div>
    </div>

    <div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
        <img src={assets.Yamunotri} alt="" className="object-cover w-full h-64" />
        <div className="flex flex-col flex-grow p-6 content">
            <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Yamunotri</h3>
            <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
                Yamunotri, also Jamnotri, is the source of the Yamuna River and the seat of the Goddess Yamuna in Hinduism. It is situated at an altitude of 3,293 metres.
            </p>
            <div className="py-2 text-xl text-orange-500 stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
            </div>
            <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 36499.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 42599.00</span></div>
            {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Yamunotri', price: 36499, category: 'Swadeshi', description: 'The source of the Yamuna River and seat of Goddess Yamuna in Hinduism, situated at an altitude of 3,293 metres in the Himalayas.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
        </div>
    </div>

    <div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
        <img src={assets.kedarnath} alt="" className="object-cover w-full h-64" />
        <div className="flex flex-col flex-grow p-6 content">
            <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Kedarnath</h3>
            <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
                Kedarnath is the most remote of the four Chota Char Dham pilgrimage sites. It is located in the Himalayas, about 3,583 m (11,755 ft) above sea level near the Chorabari Glacier.
            </p>
            <div className="py-2 text-xl text-orange-500 stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="far fa-star"></i>
            </div>
            <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 47999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 59999.00</span></div>
            {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Kedarnath', price: 47999, category: 'Swadeshi', description: 'The most remote of the four Chota Char Dham pilgrimage sites, located in the Himalayas at 3,583m above sea level near the Chorabari Glacier.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
        </div>
    </div>
    {/* 1. Nainital & Ranikhet */}
<div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
    <img src={assets.nainital} alt="Nainital" className="object-cover w-full h-64" />
    <div className="flex flex-col flex-grow p-6 content">
        <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Nainital & Ranikhet</h3>
        <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
            Explore the 'Lake District' of India and the serene military cantonment town of Ranikhet, offering panoramic views of the majestic Himalayan peaks.
        </p>
        <div className="py-2 text-xl text-orange-500 stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
        </div>
        <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 12,999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 15,999.00</span></div>
        {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Nainital & Ranikhet', price: 12999, category: 'Swadeshi', description: 'Explore the Lake District of India and the serene military cantonment town of Ranikhet, offering panoramic views of the majestic Himalayan peaks.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
    </div>
</div>

{/* 2. Rishikesh & Haridwar */}
<div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
    <img src={assets.Rishikesh} alt="Rishikesh" className="object-cover w-full h-64" />
    <div className="flex flex-col flex-grow p-6 content">
        <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Rishikesh & Haridwar</h3>
        <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
            Experience spiritual awakening at Har Ki Pauri and adventure in the Yoga Capital of the World. A perfect blend of divinity and Ganga river rafting.
        </p>
        <div className="py-2 text-xl text-orange-500 stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="far fa-star"></i>
        </div>
        <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 8,499.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 10,999.00</span></div>
        {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Rishikesh & Haridwar', price: 8499, category: 'Swadeshi', description: 'Experience spiritual awakening at Har Ki Pauri and adventure in the Yoga Capital of the World. A perfect blend of divinity and Ganga river rafting.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
    </div>
</div>

{/* 3. Almora */}
<div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
    <img src={assets.Almora} alt="Almora" className="object-cover w-full h-64" />
    <div className="flex flex-col flex-grow p-6 content">
        <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Almora</h3>
        <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
            A cultural heart of Kumaon, known for its unique wildlife, rich handicraft heritage, and the famous Kasar Devi temple's magnetic fields.
        </p>
        <div className="py-2 text-xl text-orange-500 stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
        </div>
        <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 9,999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 12,500.00</span></div>
        {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Almora', price: 9999, category: 'Swadeshi', description: 'A cultural heart of Kumaon, known for its unique wildlife, rich handicraft heritage, and the famous Kasar Devi temple magnetic fields.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
    </div>
</div>

{/* 4. Chopta */}
<div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
    <img src={assets.Chopta} alt="Chopta" className="object-cover w-full h-64" />
    <div className="flex flex-col flex-grow p-6 content">
        <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Chopta</h3>
        <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
            Often called the 'Mini Switzerland' of Uttarakhand, Chopta is the base for trekking to Tungnath, the highest Shiva temple in the world.
        </p>
        <div className="py-2 text-xl text-orange-500 stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
        </div>
        <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 7,999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 9,500.00</span></div>
        {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Chopta', price: 7999, category: 'Swadeshi', description: 'Often called the Mini Switzerland of Uttarakhand, Chopta is the base for trekking to Tungnath, the highest Shiva temple in the world.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
    </div>
</div>

{/* 5. Chakrata */}
<div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
    <img src={assets.ResortChakrata} alt="Chakrata" className="object-cover w-full h-64" />
    <div className="flex flex-col flex-grow p-6 content">
        <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Chakrata</h3>
        <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
            An offbeat paradise known for Tiger Falls and Budher caves. Perfect for those seeking solitude amidst ancient coniferous forests.
        </p>
        <div className="py-2 text-xl text-orange-500 stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="far fa-star"></i>
        </div>
        <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 6,499.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 8,000.00</span></div>
        {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Chakrata', price: 6499, category: 'Swadeshi', description: 'An offbeat paradise known for Tiger Falls and Budher caves. Perfect for those seeking solitude amidst ancient coniferous forests.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
    </div>
</div>

{/* 6. Hemkund Sahib */}
<div className="box flex flex-col flex-1 basis-[30rem] rounded-lg overflow-hidden shadow-md bg-white">
    <img src={assets.ValleyOfFlowers} alt="Hemkund Sahib" className="object-cover w-full h-64" />
    <div className="flex flex-col flex-grow p-6 content">
        <h3 className="text-3xl font-bold text-gray-800"><i className="mr-2 text-orange-500 fas fa-map-marker-alt"></i>Hemkund Sahib</h3>
        <p className="flex-grow py-4 text-xl leading-relaxed text-gray-600">
            A high-altitude Sikh pilgrimage site situated at 4,632m. It is surrounded by seven snow-capped peaks and a crystal-clear glacial lake.
        </p>
        <div className="py-2 text-xl text-orange-500 stars">
            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
        </div>
        <div className="py-2 text-2xl font-bold text-gray-800 price">Rs 18,999.00 <span className="ml-2 text-lg font-normal text-gray-400 line-through">Rs 22,000.00</span></div>
        {isSignedIn ? (
  <button onClick={() => handleBookNow({ name: 'Hemkund Sahib', price: 18999, category: 'Swadeshi', description: 'A high-altitude Sikh pilgrimage site at 4,632m, surrounded by seven snow-capped peaks and a crystal-clear glacial lake.' })} className="inline-block w-full mt-4 text-center btn">book now</button>
) : (
  <SignInButton mode="modal"><button className="inline-block w-full mt-4 text-center btn">Login to Book</button></SignInButton>
)}
    </div>
</div>
</div>
    </section>

<section className="services" id="services">
    <h1 className="space-x-2 font-bold heading">
        <span>S</span>
        <span>E</span>
        <span>R</span>
        <span>V</span>
        <span>I</span>
        <span>C</span>
        <span>E</span>
        <span>S</span>
    </h1>
    <div className="box-container">
        <div className="box">
            <i className="fas fa-hotel"></i>
            <h3>affordable hotels</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sapiente nostrum fugit at quia est,
                 dicta nemo facere alias dignissimos quasi quam nulla tenetur? Voluptatem consequuntur recusandae voluptates deserunt?
            </p>
        </div>
        <div className="box">
            <i className="fas fa-utensils"></i>
            <h3>food and drinks</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sapiente nostrum fugit at quia est,
                 dicta nemo facere alias dignissimos quasi quam nulla tenetur? Voluptatem consequuntur recusandae voluptates deserunt?
            </p>
        </div>
        <div className="box">
            <i className="fas fa-plane"></i>
            <h3>safety guides</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sapiente nostrum fugit at quia est,
                 dicta nemo facere alias dignissimos quasi quam nulla tenetur? Voluptatem consequuntur recusandae voluptates deserunt?
            </p>
        </div>
        <div className="box">
            <i className="fas fa-bullhorn"></i>
            <h3>safety guides</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sapiente nostrum fugit at quia est,
                 dicta nemo facere alias dignissimos quasi quam nulla tenetur? Voluptatem consequuntur recusandae voluptates deserunt?
            </p>
        </div>
        <div className="box">
            <i className="fas fa-globe-asia"></i>
            <h3>around the world</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sapiente nostrum fugit at quia est,
                 dicta nemo facere alias dignissimos quasi quam nulla tenetur? Voluptatem consequuntur recusandae voluptates deserunt?
            </p>
        </div>
        <div className="box">
            <i className="fas fa-hiking"></i>
            <h3>adventures</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sapiente nostrum fugit at quia est,
                 dicta nemo facere alias dignissimos quasi quam nulla tenetur? Voluptatem consequuntur recusandae voluptates deserunt?
            </p>
        </div>
    </div>
</section>


<section className="gallery" id="gallery">
    <h1 className="space-x-2 font-bold heading">
        <span>G</span><span>A</span><span>L</span><span>L</span><span>E</span><span>R</span><span>Y</span>
    </h1>
    
    <div className="flex flex-wrap gap-6 box-container">
    {[
        { img: assets.Srinagar, title: "Srinagar, Kashmir", desc: "Experience the magic of Dal Lake with a serene Shikara ride and explore the vibrant Mughal Gardens." },
        { img: assets.Tawang, title: "Tawang, Northeast", desc: "Home to the second-largest monastery in Asia, set amidst the high-altitude peaks of Arunachal Pradesh." },
        { img: assets.RannOfKutch, title: "Rann of Kutch, Gujarat", desc: "Witness the surreal beauty of the white salt desert, especially during the vibrant Rann Utsav." },
        { img: assets.Udaipur, title: "Udaipur, Rajasthan", desc: "Known as the 'Venice of the East,' famous for its stunning lake palaces and royal architectural splendor." },
        { img: assets.Havelock, title: "Havelock Island, Andaman", desc: "A tropical paradise featuring Radhanagar Beach, consistently ranked among the best beaches in Asia." },
        { img: assets.kaziranga, title: "Kaziranga, Assam", desc: "A UNESCO World Heritage site famous for being the primary home of the Great One-horned Rhinoceros." },
        { img: assets.KedarnathTemple, title: "Chardham", desc: "Explore the diverse spiritual essence of Yamunotri, Gangotri, Badrinath and Kedarnath." },
        { img: assets.Dhanaulti, title: "Dhanaulti", desc: "Nestled amid lofty Himalayan peaks, Dhanaulti is just 60 km from Mussoorie." },
        { img: assets.Goa, title: "North Goa", desc: "Famed for its lively beaches like Baga and Calangute, offering a mix of water sports and vibrant nightlife." },
        { img: assets.Hampi, title: "Hampi, Karnataka", desc: "An open-air museum of ancient ruins from the Vijayanagara Empire, featuring the iconic Stone Chariot." },
        { img: assets.jodhpur, title: "Jodhpur, Rajasthan", desc: "The 'Blue City' of Rajasthan, dominated by the massive Mehrangarh Fort and traditional bazaars." },
        { img: assets.Somnath, title: "Somnath, Gujarat", desc: "Visit the legendary Somnath Temple, an ancient spiritual gem located on the coast of the Arabian Sea." }
    ].map((item, index) => (
        <div key={index} className="group relative overflow-hidden shadow-2xl rounded-2xl border-[0.8rem] border-white flex-1 basis-[30rem] h-[28rem] cursor-pointer">
            
            {/* Image Zoom Effect */}
            <img 
                src={item.img} 
                alt={item.title} 
                className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-110" 
            />
            
            {/* Sophisticated Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center transition-all duration-500 opacity-0 bg-black/40 backdrop-blur-[2px] group-hover:opacity-100">
                
                {/* Text Sliding Up */}
                <h3 className="mb-3 text-4xl font-black text-white transition-transform duration-500 translate-y-8 group-hover:translate-y-0 drop-shadow-lg">
                    {item.title}
                </h3>
                
                <div className="w-16 h-1 mb-4 transition-all duration-700 delay-100 scale-x-0 bg-orange-500 group-hover:scale-x-100"></div>
                
                <p className="mb-6 text-xl leading-relaxed text-gray-100 transition-transform duration-500 delay-100 translate-y-8 group-hover:translate-y-0">
                    {item.desc}
                </p>
                
                <button onClick={async () => {
  setShowTrain(true);
  setWikiLoading(true);
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${item.title.split(',')[0].trim()}`);
    const data = await res.json();
    setSelectedItemWiki(data.extract || item.desc);
  } catch {
    setSelectedItemWiki(item.desc);
  }
  setWikiLoading(false);
  setTimeout(() => {
    setShowTrain(false);
    setSelectedItem(item);
  }, 2500);
}} className="inline-block px-8 py-3 text-lg font-bold text-white uppercase transition-all duration-300 delay-200 translate-y-8 bg-orange-600 rounded-full group-hover:translate-y-0 hover:bg-orange-500 hover:shadow-orange-500/40 hover:shadow-2xl">
  Discover More
</button>
            </div>
        </div>
    ))}
    </div>
</section>





<section className="review" id="review">
    <h1 className="space-x-2 font-bold heading">
        <span>R</span>
        <span>E</span>
        <span>V</span>
        <span>I</span>
        <span>E</span>
        <span>W</span>
        <span>S</span>
    </h1>

    {/* Using a single array to map reviews while keeping your Swiper layout structure */}
    {[
        { name: "Rohit Sharma", text: "Nice Offers and Good to see such cheap prices with so much stuff and activities to do" },
        { name: "John Lawrence", text: "Good services and the best thing is guide is very well prepared and knows literally the best spots" },
        { name: "Carey Anderson", text: "Food quality is better and the amount of food served is also quite good" },
        { name: "Emily Clarke", text: "Love the customer care support because they have contacts with the locals of the area and have a good connection" }
    ].map((rev, index) => (
        <div key={index} className="mb-10 swiper-container review-slider">
            <div className="swiper-wrapper">
                <div className="swiper-slide">
                    {/* Added: group, transition, hover lift, and shadow glow */}
                    <div className="box group transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_10px_30px_rgba(234,88,12,0.2)] hover:border-orange-500/30 border border-transparent">
                        <img 
                            src={assets.luffy1} 
                            alt="" 
                            className="transition-transform duration-500 group-hover:scale-110 group-hover:border-orange-500"
                        />
                        <h3 className="transition-colors duration-500 group-hover:text-orange-500">
                            {rev.name}
                        </h3>
                        <p className="transition-colors duration-500 group-hover:text-gray-200">
                            {rev.text}
                        </p>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="far fa-star"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ))}

    {/* SEE MORE REVIEWS BUTTON */}
    <div className="flex justify-center pb-10 mt-12">
    <button
  onClick={() => {
    setShowReview(true);
    setTimeout(() => {
      setShowReview(false);
      navigate('/review');
    }, 2500);
  }}
  className="group flex items-center justify-center gap-2 px-10 py-5 
             bg-orange-600 text-white rounded-full cursor-pointer transition-all duration-300
             border-[8px] border-orange-200 hover:border-orange-300 hover:bg-orange-500
             active:border-[5px] active:scale-95"
>
    {/* Text Layer */}
    <span className="text-[1.7em] font-bold tracking-[1px] uppercase">
      See More Reviews
    </span>

    {/* Icon Container with Jello Animation */}
    <div className="flex items-center pt-1 group-hover:animate-[jello_0.9s_both] origin-left">
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-[50px] h-[30px]"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
    </div>
  </button>
</div>

{/* Adding the Jello Keyframes to your Tailwind config or global CSS */}
<style jsx global>{`
  @keyframes jello {
    0% { transform: scale3d(1, 1, 1); }
    30% { transform: scale3d(0.75, 1.25, 1); }
    40% { transform: scale3d(1.25, 0.75, 1); }
    50% { transform: scale3d(0.85, 1.15, 1); }
    65% { transform: scale3d(1.05, 0.95, 1); }
    75% { transform: scale3d(0.95, 1.05, 1); }
    100% { transform: scale3d(1, 1, 1); }
  }
`}</style>
</section>




<section className="py-20 contact bg-gray-50" id="contact">
  {/* Centered Heading with Letter Gaps */}
  <h1 className="flex justify-center mb-16 space-x-3 font-bold heading">
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">C</span>
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">O</span>
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">N</span>
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">T</span>
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">A</span>
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">C</span>
    <span className="px-4 py-2 text-orange-600 bg-orange-100 rounded-lg">T</span>
  </h1>

  <div className="container mx-auto px-[9%]">
    <div className="flex flex-wrap items-center justify-center gap-12 row">

      {/* Lottie Animation Side */}
      <div className="flex-1 min-w-[350px] max-w-[700px] transform hover:scale-105 transition-transform duration-500">
        <Lottie 
          options={defaultOptions} 
          height="100%" 
          width="100%" 
          isClickToPauseDisabled={true}
        />
      </div>

      {/* CTA Side */}
      <div className="flex-1 min-w-[320px] max-w-[550px] space-y-8">
        <div className="space-y-4">
          <p className="text-5xl font-black tracking-[0.3em] text-orange-600 uppercase">We're Here For You</p>
          <h2 className="text-6xl font-black leading-none tracking-tighter text-slate-800">Got a <br/><span className="text-orange-600">Question?</span></h2>
          <p className="text-2xl leading-relaxed text-slate-500">Whether it's about a package, a custom trip, or just need help planning — our team is ready to assist you every step of the way.</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 text-slate-600">
            <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-xl">📞</div>
            <span className="text-2xl font-bold">+91 8851114020</span>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-xl">✉️</div>
            <span className="text-2xl font-bold">support@bharattrails.com</span>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-xl">📍</div>
            <span className="text-2xl font-bold">Bangalore, Karnataka</span>
          </div>
        </div>

        <button 
  onClick={() => navigate('/contact')}
  className="relative inline-flex items-center gap-4 px-12 py-6 text-2xl font-black group">
  <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-2 translate-y-2 bg-orange-800 group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
  <span className="absolute inset-0 w-full h-full transition duration-200 bg-white border-4 border-orange-600 group-hover:bg-orange-600"></span>
  <span className="relative text-orange-600 transition duration-200 group-hover:text-white">
    Let's Talk
  </span>
  <span className="relative text-orange-600 transition duration-200 transform group-hover:text-white group-hover:translate-x-2">→</span>
</button>
      </div>

    </div>
  </div>
</section>
{/*// 2. In your JSX (Below the Contact section):*/}
{/* Section with a refined background: added a faint grid and soft radial glows */}
{/* Section: Changed bg-white to bg-[#0a0a0a] (Deep Charcoal Black) */}
{/* Section: Gradient from Deep Navy to Black */}
<section className="relative z-0 flex flex-col items-center justify-center pt-48 pb-20 overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#020617]" id="highlights">
  
  {/* TOPOGRAPHICAL TEXTURE */}
  {/* This adds subtle wavy lines that look like mountain elevations */}
  <div className="absolute inset-0 opacity-[0.08] pointer-events-none invert" 
       style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/topography.png")` }}>
  </div>
  
  {/* AMBIENT LIGHTING */}
  {/* A soft "Moonlight" glow from the top left */}
  <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

  <div className="relative z-10 w-full max-w-[90%] px-4">
    
    {/* Heading: Frosted Glass Style for the letters */}
    <h1 className="flex justify-center mb-6 space-x-3 font-bold heading">
      {['V','I','S','U','A','L','S'].map((letter, i) => (
        <span key={i} className="px-5 py-3 text-white transition-colors duration-300 border shadow-xl bg-white/10 backdrop-blur-md border-white/20 rounded-xl hover:border-orange-400">
          {letter}
        </span>
      ))}
    </h1>

    {/* Slider Wrapper: Elevated "Floating" Container */}
    <div className="p-2 mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[2rem]">
      <div className="bg-[#020617] rounded-[1.8rem] p-2">
        <Slider {...sliderSettings} className="w-full slick-custom">
          {/* Slide 1 */}
          <div className="px-1 outline-none">
            <video 
              ref={el => videoRefs.current[0] = el} 
              controls 
              className="w-full h-[450px] object-cover rounded-2xl" 
              autoPlay 
              loop 
              muted
            >
              <source src={assets.video1} type="video/mp4" />
            </video>
          </div>
          
          {/* Slide 2 */}
          <div className="px-1 outline-none">
            <video 
              ref={el => videoRefs.current[1] = el} 
              controls 
              className="w-full h-[450px] object-cover rounded-2xl" 
              autoPlay 
              loop 
              muted
            >
              <source src={assets.video2} type="video/mp4" />
            </video>
          </div>

          {/* Slide 3 */}
          <div className="px-1 outline-none">
            <video 
              ref={el => videoRefs.current[2] = el} 
              controls 
              className="w-full h-[450px] object-cover rounded-2xl" 
              autoPlay 
              loop 
              muted
            >
              <source src={assets.video3} type="video/mp4" />
            </video>
          </div>
        </Slider>
      </div>
    </div>
  </div>
</section>


<section className="relative pt-24 pb-12 overflow-hidden bg-[#020617] text-white">
  {/* Top Accent Line */}
  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-40"></div>
  
  {/* px-[4%] and w-full ensures it stretches across the screen */}
  <div className="w-full px-[4%]">
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-6 box-container">
      
      {/* 1. Brand & Newsletter - Given 2 columns to prevent squishing others */}
      <div className="space-y-8 lg:col-span-2">
  <h3 className="flex gap-1 text-6xl font-black tracking-tighter uppercase">
    {/* Saffron (Saffron/Orange) */}
    <span className="text-[#FF9933]">BHA</span>
    
    {/* White (with a subtle glow to pop on dark bg) */}
    <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">RAT</span>
    
    {/* Green (India Green) */}
    <span className="text-[#138808]">TRAILS</span>
  </h3>
  
  <p className="max-w-xl text-2xl leading-relaxed text-gray-300">
    Your premier gateway to the mystical lands of Uttarakhand. We craft journeys that stay in your heart forever. Join thousands of adventurers today.
  </p>
  <div className="grid grid-cols-3 gap-4 pt-4">
  
  <div className="relative p-6 overflow-hidden text-center transition-all duration-300 border cursor-default group bg-white/5 rounded-2xl border-white/10 hover:border-orange-500/50 hover:bg-orange-500/10 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20">
    <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-br from-orange-500/10 to-transparent group-hover:opacity-100"></div>
    <p className="relative text-4xl font-black text-orange-500 transition-transform duration-300 group-hover:scale-110">10k+</p>
    <p className="relative mt-1 text-sm font-bold tracking-widest text-gray-400 uppercase transition-colors group-hover:text-orange-300">Explorers</p>
  </div>

  <div className="relative p-6 overflow-hidden text-center transition-all duration-300 border cursor-default group bg-white/5 rounded-2xl border-white/10 hover:border-orange-500/50 hover:bg-orange-500/10 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20">
    <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-br from-orange-500/10 to-transparent group-hover:opacity-100"></div>
    <p className="relative text-4xl font-black text-orange-500 transition-transform duration-300 group-hover:scale-110">50+</p>
    <p className="relative mt-1 text-sm font-bold tracking-widest text-gray-400 uppercase transition-colors group-hover:text-orange-300">Destinations</p>
  </div>

  <div className="relative p-6 overflow-hidden text-center transition-all duration-300 border cursor-default group bg-white/5 rounded-2xl border-white/10 hover:border-orange-500/50 hover:bg-orange-500/10 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20">
    <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-br from-orange-500/10 to-transparent group-hover:opacity-100"></div>
    <p className="relative text-4xl font-black text-orange-500 transition-transform duration-300 group-hover:scale-110">4.9★</p>
    <p className="relative mt-1 text-sm font-bold tracking-widest text-gray-400 uppercase transition-colors group-hover:text-orange-300">Rating</p>
  </div>

</div>
      </div>

      {/* 2. Trending Destinations */}
      <div className="space-y-6 lg:col-span-1">
        <h3 className="inline-block pb-3 text-2xl font-bold tracking-widest text-white uppercase border-b-2 border-orange-500/50">Trending</h3>
        <ul className="space-y-5 text-2xl text-gray-400">
          {['Kedarnath Trek', 'Auli Skiing', 'Rishikesh Rafting', 'Valley of Flowers', 'Mussoorie Hills'].map((item) => (
            <li key={item} className="flex items-center gap-3 transition-all cursor-pointer hover:text-orange-400 hover:translate-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>{item}
            </li>
          ))}
        </ul>
      </div>

      {/* 3. Experience Hub */}
      <div className="space-y-6 lg:col-span-1">
        <h3 className="inline-block pb-3 text-2xl font-bold tracking-widest text-white uppercase border-b-2 border-orange-500/50">Experience</h3>
        <nav className="flex flex-col space-y-5 text-2xl font-medium">
          <a href="#packages" className="text-gray-400 transition-all duration-300 hover:text-orange-500 hover:translate-x-2">
            <i className="mr-3 text-orange-500 fas fa-campground"></i> Camping Sites
          </a>
          <a href="#packages" className="text-gray-400 transition-all duration-300 hover:text-orange-500 hover:translate-x-2">
            <i className="mr-3 text-orange-500 fas fa-mountain"></i> Mountain Treks
          </a>
          <a href="#packages" className="text-gray-400 transition-all duration-300 hover:text-orange-500 hover:translate-x-2">
            <i className="mr-3 text-orange-500 fas fa-om"></i> Spiritual Tours
          </a>
          <a href="#gallery" className="text-gray-400 transition-all duration-300 hover:text-orange-500 hover:translate-x-2">
            <i className="mr-3 text-orange-500 fas fa-camera-retro"></i> Photo Expeditions
          </a>
        </nav>
      </div>

      {/* 4. Support */}
      <div className="space-y-6 lg:col-span-1">
  <h3 className="inline-block pb-3 text-2xl font-bold tracking-widest text-white uppercase border-b-2 border-orange-500/50">Support</h3>
  <ul className="space-y-5 text-2xl font-medium text-gray-400">
    <li onClick={() => navigate('/contact')} className="transition-colors cursor-pointer hover:text-orange-400">Help Center</li>
    <li onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="transition-colors cursor-pointer hover:text-orange-400">Safety Guides</li>
    <li onClick={() => navigate('/gallery')} className="transition-colors cursor-pointer hover:text-orange-400">Privacy Policy</li>
    <li onClick={() => navigate('/gallery')} className="transition-colors cursor-pointer hover:text-orange-400">Partner with us</li>
  </ul>
</div>

      {/* 5. Contact Info - Now has its own stable column */}
      <div className="space-y-8 lg:col-span-1">
        <h3 className="inline-block pb-3 text-2xl font-bold tracking-widest text-white uppercase border-b-2 border-orange-500/50">Contact</h3>
        <div className="space-y-5 text-2xl text-gray-300">
          <p className="flex items-center gap-4"><i className="text-2xl text-orange-500 fas fa-phone-alt"></i> +91 98765 43210</p>
          <p className="flex items-center gap-4"><i className="text-2xl text-orange-500 fas fa-envelope"></i> info@bharattrails.com</p>
          <div className="flex gap-4 pt-4">
            {['facebook-f', 'instagram', 'twitter', 'linkedin-in'].map((icon, i) => (
              <a key={i} href="#" className="flex items-center justify-center w-12 h-12 transition-all border-2 shadow-lg rounded-xl bg-white/5 border-white/10 hover:bg-orange-500 hover:scale-110">
                <i className={`fab fa-${icon} text-xl`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

    </div>

    {/* Bottom Bar */}
    <div className="flex flex-wrap items-center justify-between gap-10 pt-12 mt-20 border-t-2 border-white/5">
      <div className="flex items-center gap-8 transition-opacity opacity-60 grayscale hover:opacity-100 hover:grayscale-0">
        <i className="text-6xl fab fa-cc-visa"></i>
        <i className="text-6xl fab fa-cc-mastercard"></i>
        <i className="text-6xl fab fa-cc-apple-pay"></i>
        <i className="text-6xl fab fa-cc-amazon-pay"></i>
      </div>
      
      <div className="text-2xl tracking-wide text-right text-gray-500">
        <p>Created by <span className="font-bold text-orange-500">Ujjwal Tomar</span></p>
        <p className="mt-1 text-lg">&copy; {new Date().getFullYear()} Bharat Trails Tourism. All Rights Reserved.</p>
      </div>
    </div>
  </div>
</section>

      {/* ALL OTHER SECTIONS REMAIN SAME */}
      {/* IMPORTANT: Just make sure every class becomes className */}
      {/* And label for becomes htmlFor */}

      {/* Paste remaining sections exactly same but with:
            class → className
            for → htmlFor
      */}
{/* OWLS TRANSITION OVERLAY */}
{showOwls && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/10 backdrop-blur-2xl">
          <LottieReact
            animationData={owlsAnimation}
            loop={true}
            style={{ width: '400px', height: '400px' }}
          />
          <h2 className="mb-4 text-5xl font-black text-slate-800"
            style={{ animation: 'fadeInUp 0.5s 0.3s ease-out forwards', opacity: 0 }}>
            Preparing Your Expedition...
          </h2>
          <p className="text-2xl font-bold tracking-widest text-orange-600 uppercase"
            style={{ animation: 'fadeInUp 0.5s 0.6s ease-out forwards', opacity: 0 }}>
            {pendingPackage?.name}
          </p>
          <div className="h-2 mt-8 overflow-hidden rounded-full w-80 bg-slate-200">
            <div className="h-full bg-orange-600 rounded-full"
              style={{ animation: 'loadingBar 2.5s ease-out forwards' }}>
            </div>
          </div>
        </div>
      )}

    {/* TRAIN TRANSITION OVERLAY */}
    {/* TRAIN TRANSITION OVERLAY */}
    {/* DISCOVER MORE MODAL */}
{/* DISCOVER MORE MODAL */}
{selectedItem && (
  <div 
    className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl"
    onClick={() => setSelectedItem(null)}
    style={{ animation: 'fadeInUp 0.4s ease-out forwards' }}
  >
    <div 
      className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col mt-28"
      onClick={(e) => e.stopPropagation()}
      style={{ animation: 'bounceIn 0.5s ease-out forwards' }}
    >
      {/* Large Image Header */}
      <div className="relative h-[45vh] overflow-hidden flex-shrink-0">
        <img 
          src={selectedItem.img} 
          alt={selectedItem.title}
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        {/* Title over image */}
        <div className="absolute bottom-0 left-0 right-0 p-10">
          <p className="text-orange-400 text-sm font-black tracking-[0.4em] uppercase mb-2">
            🏔️ Bharat Trails — Destination Spotlight
          </p>
          <h2 className="text-6xl font-black leading-tight text-white drop-shadow-2xl">
            {selectedItem.title}
          </h2>
        </div>

        {/* Close button */}
        <button 
          onClick={() => setSelectedItem(null)}
          className="absolute flex items-center justify-center w-12 h-12 text-2xl font-black text-white transition-all rounded-full shadow-xl top-6 right-6 bg-white/20 backdrop-blur-md hover:bg-white hover:text-slate-800">
          ✕
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 p-10 space-y-8 overflow-y-auto bg-white">
        
        {/* Tags */}
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 text-sm font-black tracking-widest text-orange-600 uppercase bg-orange-100 rounded-full">India</span>
          <span className="px-4 py-2 text-sm font-black tracking-widest uppercase rounded-full bg-slate-100 text-slate-600">Tourism</span>
          <span className="px-4 py-2 text-sm font-black tracking-widest text-green-600 uppercase bg-green-100 rounded-full">Bharat Trails Verified</span>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-slate-100"></div>

        {/* Wikipedia Info */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-3 text-2xl font-black text-slate-800">
            <div className="w-8 h-1 bg-orange-500 rounded-full"></div>
            About This Destination
          </h3>
          {wikiLoading ? (
            <p className="text-xl text-slate-400 animate-pulse">Loading information...</p>
          ) : (
            <p className="text-xl font-medium leading-relaxed text-slate-600">
              {selectedItemWiki}
            </p>
          )}
        </div>

        {/* Stats Row */}
        {/* Stats Row */}
<div className="grid grid-cols-3 gap-6 pt-4">
  <div className="p-6 text-center border border-orange-100 bg-orange-50 rounded-2xl">
    <p className="text-3xl font-black text-orange-600">
      ⭐ {selectedItem.rating || '4.5'}
    </p>
    <p className="mt-1 text-sm font-bold tracking-widest uppercase text-slate-500">Rating</p>
  </div>
  <div className="p-6 text-center border bg-slate-50 rounded-2xl border-slate-100">
    <p className="text-3xl font-black text-slate-700">
      {selectedItem.title.toLowerCase().includes('beach') || selectedItem.title.toLowerCase().includes('andaman') || selectedItem.title.toLowerCase().includes('goa') ? '🏖️ Beach' :
       selectedItem.title.toLowerCase().includes('temple') || selectedItem.title.toLowerCase().includes('chardham') || selectedItem.title.toLowerCase().includes('sahib') ? '🛕 Pilgrimage' :
       selectedItem.title.toLowerCase().includes('kutch') || selectedItem.title.toLowerCase().includes('rajasthan') || selectedItem.title.toLowerCase().includes('jodhpur') || selectedItem.title.toLowerCase().includes('udaipur') ? '🏰 Heritage' :
       selectedItem.title.toLowerCase().includes('kaziranga') || selectedItem.title.toLowerCase().includes('assam') ? '🦏 Wildlife' :
       '🏕️ Trek'}
    </p>
    <p className="mt-1 text-sm font-bold tracking-widest uppercase text-slate-500">Activity</p>
  </div>
  <div className="p-6 text-center border border-green-100 bg-green-50 rounded-2xl">
    <p className="text-3xl font-black text-green-600">✅ Safe</p>
    <p className="mt-1 text-sm font-bold tracking-widest uppercase text-slate-500">Status</p>
  </div>
</div>
      </div>
    </div>
  </div>
)}

    {/* REVIEW TRANSITION OVERLAY */}
    {showReview && (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/10 backdrop-blur-2xl">
        <LottieReact
          animationData={reviewAnimation}
          loop={true}
          style={{ width: '400px', height: '400px' }}
        />
        <h2 className="mb-4 text-5xl font-black text-slate-800"
          style={{ animation: 'fadeInUp 0.5s 0.3s ease-out forwards', opacity: 0 }}>
          Loading Reviews...
        </h2>
        <div className="h-2 mt-8 overflow-hidden rounded-full w-80 bg-slate-200">
          <div className="h-full bg-orange-600 rounded-full"
            style={{ animation: 'loadingBar 2.5s ease-out forwards' }}>
          </div>
        </div>
      </div>
    )}

    {/* TRAIN TRANSITION OVERLAY */}
    {showTrain && (
      <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white/10 backdrop-blur-2xl">
        <LottieReact
          animationData={trainAnimation}
          loop={true}
          style={{ width: '400px', height: '400px' }}
        />
        <h2 className="mb-4 text-5xl font-black text-slate-800"
          style={{ animation: 'fadeInUp 0.3s 0.2s ease-out forwards', opacity: 0 }}>
          Loading...
        </h2>
        <div className="h-2 mt-8 overflow-hidden rounded-full w-80 bg-slate-200">
          <div className="h-full bg-orange-600 rounded-full"
            style={{ animation: 'loadingBar 2.5s ease-out forwards' }}>
          </div>
        </div>
      </div>
    )}

    </>
  );
}

export default Travel;
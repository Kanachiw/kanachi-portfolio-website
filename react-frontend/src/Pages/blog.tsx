import React, { useState, useEffect } from "react";
import NavBar from "../routes/navbar";
import ReactMarkdown from "react-markdown"; // Import react-markdown
import ladingMedia from "../media/Tethical_video.mov";
import logo from "../media/tethicals_logo.svg";
import { Footer } from "../globalLayouts/footer";
import BlogPosts from "./blogdata";
import "../styles/blog/blog.css";

function truncate_text(text: string) {
  text = text.replace(/##/g, "");
  const all_words: string[] = text.split(" ");
  // const words = text.replace(/##/g, "").split(" ");
  const max_char = 200;
  if (text.length > max_char) {
    var truncated_word: string[] = text.slice(0, max_char).split(" ");
    const new_truncated_word =
      truncated_word[-1] == all_words[truncated_word.length - 1]
        ? truncated_word
        : truncated_word.pop();
    text = truncated_word.join(" ") + "... see more";
  }

  return text;
}

interface AboutTextProps {
  aboutTitle: string;
  description: string;
}

const AboutText: React.FC<AboutTextProps> = ({ aboutTitle, description }) => {
  return (
    <div>
      <div>
        <h1 className="page-title">{aboutTitle}</h1>
      </div>
      <div>
        <p className="summary">{description}</p>
      </div>
    </div>
  );
};

function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPosts[]>([]);;
  const apiUrl = 'http://localhost:1337/api/blogs?populate=%2A';

  useEffect(() => {
    // Fetch data from your API when the component mounts
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        // Assuming your API returns an array of blog posts under "data"
        setBlogPosts(data.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  
  const BlogCard: React.FC = () => {
    return (
      <div className="blogs ">
        {blogPosts.map((post) => (
          <div className="blog-card" key={post.id}>
            <div className="blog-image">
              <img
                className="blog-image"
                src={
                   post.attributes.images.data[0].attributes.ext === ".jpeg" ?  'http://localhost:1337'+ post.attributes.images.data[0].attributes.formats.medium.url : logo}
                alt={post.attributes.images.data[0].attributes.alternativeText}/>
            </div>
            <div className='blog-content'>
            <div className="blog-card-title">
              <h2 className="blog-card-title">{post.attributes.Title}</h2>
            </div>
            <div className="blog-card-type">
              <h3 className="blog-card-type">
                {" "}
                {post.attributes.is_podcast ? "Podcast" : "Blog"}{" "}
              </h3>
            </div>
            <div className="blog-card-descr">
              <p className="blog-card-descr">
                {truncate_text(
                  post.attributes.description +
                    (post.attributes.content ? post.attributes.content : "")
                )}
              </p>
            </div>
            </div>
            <div className="ReadMore">
              <button className="ReadMore"> Read More </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <React.Fragment>
      <div className="homepage">
        <NavBar />
        <div className="page-content">
          <div className="page-title">
            <h1 className="page-title">Tethical Blog & Pod </h1>
          </div>
          <VideoComponent />
          <div className="blog-logo">
            <img
              className="blog-logo"
              src={logo}
              alt="picture of tethical logo"
            />
          </div>
          <div className="about">
            <AboutText
              aboutTitle="the future of tech is evolving "
              description="In the face of advancing technology, it becomes imperative to engage in passionate discussions
             about product ethics. As engineers, it is our duty to uphold the highest standards of accountability,
              ensuring that our innovations serve the greater good and adhere to ethical principles."
            />
            <AboutText
              aboutTitle="why tethicals"
              description="I'm eager to engage in lively discussions with my friends about the ever-evolving world of technology.
             Let's exchange thoughts, delve into the latest innovations, and explore the challenges and opportunities shaping our digital landscape.
              Our passion for tech will ignite insightful conversations that keep us informed and inspired."
            />
            <div className="gallery">
              <h2 className="gallery">G a l l e r y</h2>
            </div>
          </div>
          <BlogCard />
        </div>
        {window.innerWidth > 450 && <Footer />}
      </div>
    </React.Fragment>
  );
}

const VideoComponent: React.FC = () => {
  return (
    <div className="landingMedia">
      <video className="landingMedia" autoPlay loop>
        <source src={ladingMedia} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default Blog;

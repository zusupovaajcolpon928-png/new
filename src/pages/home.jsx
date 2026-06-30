import { useState } from 'react';
import './home.css';
import categories from '../data/categories';
import news from '../data/news';

function Home() {
    const [selectedCategory, setSelectedCategory] = useState(1);

    const filteredNews = news.filter(
        item => item.categoryId === selectedCategory
    );

    return (
        <div className="home">
            <div className="header">
                <h1>News</h1>
            </div>

            <div className="search-box">
                <input type="text" placeholder="Search" />
                <button>Search</button>
            </div>

            <div className="categories">
                {categories.map((item) => (
                    <button
                        key={item.id}
                        className={selectedCategory === item.id ? 'active' : ''}
                        onClick={() => setSelectedCategory(item.id)}
                    >
                        {item.name}
                    </button>
                ))}
            </div>

            <div className="news-container">
                {filteredNews.length > 0 ? (
                    filteredNews.map((item) => (
                        <article key={item.id} className="news-card">
                            <img src={item.image} alt={item.title} />
                            <div className="news-info">
                                <h2>{item.title}</h2>
                                <p>{item.description}</p>
                                <h4>{item.date}</h4>
                                <a href={item.link}>{item.source}</a>
                            </div>
                        </article>
                    ))
                ) : (
                    <p>No news available</p>
                )}
            </div>
        </div>
    );
}

export default Home;
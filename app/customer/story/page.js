'use client';
import { useRouter } from 'next/navigation';
import styles from './story.module.css';

export default function StoryPage() {
  const router = useRouter();

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1>Our Story</h1>
          <p>A Journey of Passion, Flavor & Tradition</p>
        </div>
      </div>

      {/* Story Content */}
      <div className={styles.content}>
        {/* Beginning Section */}
        <section className={styles.section}>
          <div className={styles.sectionContent}>
            <div className={styles.textContent}>
              <span className={styles.badge}>THE BEGINNING</span>
              <h2>Where It All Started</h2>
              <p>
                In 1985, our founder Chef Marco Antonio opened the first restaurant 
                with a simple dream: to bring authentic, homemade flavors to every table. 
                What started as a small family kitchen has grown into a beloved dining 
                destination, but our commitment to quality and tradition remains unchanged.
              </p>
              <p>
                Every recipe we serve today carries the same love and attention to detail 
                that Chef Marco put into his very first dish. We believe that great food 
                brings people together, creating memories that last a lifetime.
              </p>
            </div>
            <div className={styles.imageContent}>
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop" 
                alt="Restaurant interior"
              />
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className={styles.section} style={{ background: '#f9fafb' }}>
          <div className={styles.sectionContent} style={{ flexDirection: 'row-reverse' }}>
            <div className={styles.textContent}>
              <span className={styles.badge}>OUR PHILOSOPHY</span>
              <h2>Fresh, Local & Sustainable</h2>
              <p>
                We partner with local farmers and suppliers to source the freshest 
                ingredients. Our menu changes with the seasons, ensuring that every 
                dish showcases ingredients at their peak flavor.
              </p>
              <p>
                Sustainability isn't just a buzzword for us—it's a way of life. From 
                our eco-friendly packaging to our zero-waste kitchen practices, we're 
                committed to protecting the planet for future generations.
              </p>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>100%</span>
                  <span className={styles.statLabel}>Fresh Ingredients</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>50+</span>
                  <span className={styles.statLabel}>Local Partners</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>Zero</span>
                  <span className={styles.statLabel}>Food Waste</span>
                </div>
              </div>
            </div>
            <div className={styles.imageContent}>
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop" 
                alt="Fresh ingredients"
              />
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>MEET THE TEAM</span>
            <h2>The Heart Behind Every Dish</h2>
            <p>Our talented team of chefs and staff work tirelessly to bring you an unforgettable dining experience</p>
          </div>
          <div className={styles.teamGrid}>
            <div className={styles.teamCard}>
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop" 
                alt="Chef Marco"
              />
              <h3>Chef Marco Antonio</h3>
              <p className={styles.role}>Executive Chef & Founder</p>
              <p className={styles.bio}>
                With over 40 years of culinary experience, Chef Marco brings passion 
                and innovation to every dish.
              </p>
            </div>
            <div className={styles.teamCard}>
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&h=400&fit=crop" 
                alt="Chef Sofia"
              />
              <h3>Chef Sofia Rodriguez</h3>
              <p className={styles.role}>Head Pastry Chef</p>
              <p className={styles.bio}>
                Sofia's creative desserts have won multiple awards and captured 
                the hearts of our guests.
              </p>
            </div>
            <div className={styles.teamCard}>
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=400&fit=crop" 
                alt="Chef David"
              />
              <h3>Chef David Chen</h3>
              <p className={styles.role}>Sous Chef</p>
              <p className={styles.bio}>
                David's expertise in fusion cuisine brings exciting new flavors 
                to our seasonal menu.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className={styles.section} style={{ background: '#0a0a0a', color: 'white' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge} style={{ background: '#d4a574' }}>OUR VALUES</span>
            <h2 style={{ color: 'white' }}>What We Stand For</h2>
          </div>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🌟</div>
              <h3>Quality First</h3>
              <p>We never compromise on the quality of our ingredients or preparation</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>❤️</div>
              <h3>Made with Love</h3>
              <p>Every dish is prepared with care, passion, and attention to detail</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🤝</div>
              <h3>Community</h3>
              <p>We're proud to be part of the local community and give back whenever we can</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🌱</div>
              <h3>Sustainability</h3>
              <p>Protecting our planet through responsible sourcing and eco-friendly practices</p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.badge}>OUR JOURNEY</span>
            <h2>Milestones & Achievements</h2>
          </div>
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1985</div>
              <div className={styles.timelineContent}>
                <h3>The Beginning</h3>
                <p>First restaurant opened in downtown with just 10 tables</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1992</div>
              <div className={styles.timelineContent}>
                <h3>Expansion</h3>
                <p>Opened our second location and introduced catering services</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2005</div>
              <div className={styles.timelineContent}>
                <h3>Award Winning</h3>
                <p>Received "Best Restaurant of the Year" award</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2015</div>
              <div className={styles.timelineContent}>
                <h3>Going Green</h3>
                <p>Became 100% sustainable with zero-waste kitchen</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2025</div>
              <div className={styles.timelineContent}>
                <h3>Digital Innovation</h3>
                <p>Launched online ordering and delivery platform</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <h2>Join Our Story</h2>
          <p>Experience the flavors that have been delighting guests for over 40 years</p>
          <div className={styles.ctaButtons}>
            <button onClick={() => router.push('/customer/menu')} className={styles.primaryBtn}>
              View Menu
            </button>
            <button onClick={() => router.push('/customer')} className={styles.secondaryBtn}>
              Back to Home
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

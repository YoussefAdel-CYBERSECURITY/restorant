'use client';
import { useRouter } from 'next/navigation';
import styles from './customer.module.css';

export default function CustomerHome() {
  const router = useRouter();

  const specialItems = [
    { name: 'FINES TARTARE STEAK', description: 'Sed ut perspiciatis unde omnis iste natus', price: 39 },
    { name: 'CREAMY CHICKEN SOUP', description: 'Sed ut perspiciatis unde omnis iste natus', price: 22 },
    { name: 'BOILED EGGS ON TOAST', description: 'Sed ut perspiciatis unde omnis iste natus', price: 18 },
    { name: 'BEST ROASTED RUMSTEAK', description: 'Sed ut perspiciatis unde omnis iste natus', price: 46 },
    { name: 'RISOTTO & MUSHROOMS', description: 'Sed ut perspiciatis unde omnis iste natus', price: 28 },
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <p className={styles.heroWelcome}>Welcome to our delicious restaurant</p>
          <h1 className={styles.heroTitle}>BEHIND THE DISHES</h1>
          <p className={styles.heroDescription}>
            Sed ut perspiciatis unde omnis iste natus error sit<br/>
            voluptatem accusantium doloremque laudantium
          </p>
          <button className={styles.heroBtn} onClick={() => router.push('/customer/menu')}>
            Read More
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section className={styles.about}>
        <div className={styles.aboutContent}>
          <p className={styles.aboutLabel}>Special selection</p>
          <h2 className={styles.aboutTitle}>ABOUT US</h2>
        </div>

        <div className={styles.aboutGrid}>
          <div className={styles.aboutImage}>
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=800&fit=crop" 
              alt="Delicious Steak" 
              className={styles.realFoodImage} 
            />
          </div>
          
          <div className={styles.aboutText}>
            <p className={styles.aboutSubtitle}>Delicious & Amazing</p>
            <h3 className={styles.aboutHeading}>TRADITIONAL<br/>& MODERN</h3>
            <p className={styles.aboutDescription}>
              Sed ut perspiciatis unde omnis iste natus<br/>
              error sit voluptatem accusantium doloremque<br/>
              laudantium
            </p>
            <button className={styles.aboutBtn} onClick={() => router.push('/customer/story')}>
              See our story
            </button>
          </div>

          <div className={styles.aboutImages}>
            <div className={styles.smallImage}>
              <img 
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop" 
                alt="Pizza" 
                className={styles.realFoodImage} 
              />
            </div>
            <div className={styles.smallImage}>
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop" 
                alt="Pasta" 
                className={styles.realFoodImage} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Special Menu Section */}
      <section className={styles.special}>
        <div className={styles.specialGrid}>
          <div className={styles.specialImage}>
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=800&fit=crop" 
              alt="Chef Cooking" 
              className={styles.realFoodImage} 
            />
          </div>

          <div className={styles.specialMenu}>
            <p className={styles.specialLabel}>Our healthy food</p>
            <h2 className={styles.specialTitle}>OUR SPECIAL</h2>

            <div className={styles.menuList}>
              {specialItems.map((item, idx) => (
                <div key={idx} className={styles.menuItem}>
                  <div className={styles.menuItemHeader}>
                    <h4 className={styles.menuItemName}>{item.name}</h4>
                    <span className={styles.menuItemPrice}>${item.price}</span>
                  </div>
                  <p className={styles.menuItemDesc}>{item.description}</p>
                  <div className={styles.menuItemLine}></div>
                </div>
              ))}
            </div>

            <button className={styles.viewMenuBtn} onClick={() => router.push('/customer/menu')}>
              View all menu
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

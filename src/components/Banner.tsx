import styles from './banner.module.css'
import Image from 'next/image';


export default function Banner() {
    return (

        <div className= {styles.Banner}>
            <Image src = {'/img/seaview.jpg'}
            alt='cover'
            priority
            fill = {true}
            objectFit='cover'>
            </Image>

            <div className={styles.BannerText}>
                <h1 className='text-3xl font-bold'>where every event finds its venue</h1>
                <h3>Finding Perfect venue has never been easier. Whatever it's wedding. We can find</h3>
            </div>
        </div>


    );
}
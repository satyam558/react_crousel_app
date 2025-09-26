import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import './index.css';

import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';

export default function App() {
  return (
    <>
      <Swiper
        spaceBetween={30}
        effect={'fade'}
        navigation={true}
        loop={true}
        autoplay={{delay:2500,disableOnInteraction:false}}
        pagination={{
          clickable: true,
        }}
        modules={[EffectFade, Navigation, Pagination,Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="https://picsum.photos/id/1015/800/400" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1016/800/400" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1018/800/400" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}

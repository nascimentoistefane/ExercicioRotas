import { Carousel } from 'react-responsive-carousel'
import "react-responsive-carousel/lib/styles/carousel.min.css"

function CarouselHome(){
return(
<Carousel autoPlay infiniteLoop showThumbs={false}>

<div>
<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"/>
</div>

<div>
<img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"/>
</div>

<div>
<img src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"/>
</div>

</Carousel>
)
}

export default CarouselHome
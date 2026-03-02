import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div>
      <section style={{backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSSkq1y0ehGC21cQYHfl7ehbI_rx-OZHDx5A&s')`, backgroundPosition:'center',backgroundAttachment:'fixed',width:'100%',height:'600px'}}>
      <div className="d-flex justify-content-center align-items-center">
        <Link to={'/Cat'}>
            <Button className='align-center'>View Cat Details</Button>
        </Link>
       </div>
      </section>
    </div>
  )
}

export default LandingPage

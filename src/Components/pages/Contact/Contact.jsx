import React from 'react'
import Nav from '../../Nav/Nav'
import ContSec from '../../ContSec/ContSec'
// import ContSec2 from '../../ContSec2/ContSec2'
import Product from '../../Product/Product'
import FooterSec from '../../footerSec/footerSec'
import Footer from '../../Footer/Footer'

const Contact = () => {
  return (
    <div>
      <Nav/>
      <Product
      title='Contact'
      page='Contact'/>
      {/* <ContSec2/> */}
      <ContSec/>
      <FooterSec/>
      <Footer marginTop="mt-4" />
    </div>
  )
}

export default Contact

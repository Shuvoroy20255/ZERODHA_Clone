import "./Body.css";

function Body() {
  return (
    <>
    <div className='parent1'>
        <div>
        <h1>Invest in everything</h1>
        </div>
        <div>
            <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        </div>
        <div>
            <button>Sign up for free</button>
        </div>
    </div>
    <div className='parent2'>
        <div className='text'>
            <h2>Trust with confidence</h2>
            <br />
            <h3>Customer-first always</h3>
            <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
            <br />
            <h3>No spam or gimmicks</h3>
            <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
            <br />
            <h3>The Zerodha universe</h3>
            <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
            <br />
            <h3>Do better with money</h3>
            <p>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
        <div className='service-image'>
            <img src="https://zerodha.com/static/images/ecosystem.png" alt="" />
            <a href="">Explore our product &rarr;</a>
            <a href="">Try Kite demo &rarr;</a>
        </div>
    </div>
    <br />
    <div className='api'>
        <div id='first'>
            <img src="https://zerodha.com/static/images/kc-logo-landing.svg" alt="" />
        </div>
        <div id='second'>
            <p>Need more? Build your own trading and investing experience with Kite Connect, simple HTTP APIs to place orders, stream market data, manage your account, and more.</p>
        </div>
        <div id='third'>
            <img src="https://zerodha.com/static/images/kc-banner-image.svg" alt="" />
        </div>
    </div>
    <div id='pricing-main'>
        <div>
            <h2>Unbeatable pricing</h2>
            <br /><br />
            <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
        </div>
        <div>
            <div>

            </div>
            <div>

            </div>
            <div>

            </div>
        </div>
    </div>
    </>
  )
}

export default Body;
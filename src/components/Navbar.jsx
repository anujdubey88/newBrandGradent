import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="header">
      <section className="section-marquee-secondary">
        <div className="line" />
        <div
          className="marquee-secondary-inner"
          style={{
            willChange: "transform",
            transform:
              "translate3d(-58.978%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
          <div className="marquee-secondary-text">
            +++ Open for new projects
          </div>
        </div>
        <div className="line" />
      </section>
      <div className="navbar-wrapper">
        <div className="navbar">
          <header className="navbar-inner">
            <div
              id="w-node-cf665aa7-612c-9713-0917-12f535c66615-35c6660f"
              className="navbar-left"
            >
              <div className="navbar-logo">
                <a
                  href="http://localhost:3000/"
                  aria-current="page"
                  className="w-inline-block w--current"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6576d38ff6d7ce6fc8c0c996_9.svg"
                    loading="eager"
                    width={100}
                    height="Auto"
                    alt=""
                    className="navbar-logo-image"
                  />
                </a>
              </div>
            </div>
            <div className="line-vertical" />
            <div
              id="w-node-cf665aa7-612c-9713-0917-12f535c66629-35c6660f"
              className="navbar-right"
            >
              <nav className="navbar-menu">
                <Link to="/" className="navbar-menu-item-link w-inline-block">
                  <div className="navbar-menu-item-inner">
                    <div>Home</div>
                    <div
                      className="navbar-menut-item-line"
                      style={{ width: "0%", height: 1 }}
                    />
                  </div>
                </Link>
                <Link
                  to="/projects"
                  className="navbar-menu-item-link w-inline-block"
                >
                  <div className="navbar-menu-item-inner">
                    <div>Projects</div>
                    <div
                      className="navbar-menut-item-line"
                      style={{ width: "0%" }}
                    />
                  </div>
                </Link>
                <Link
                  to="/services"
                  className="navbar-menu-item-link w-inline-block"
                >
                  <div className="navbar-menu-item-inner">
                    <div>Services</div>
                    <div
                      className="navbar-menut-item-line"
                      style={{ width: "0%" }}
                    />
                  </div>
                </Link>
                <Link to="about"
                  className="navbar-menu-item-link w-inline-block"
                >
                  <div className="navbar-menu-item-inner">
                    <div>About</div>
                    <div
                      className="navbar-menut-item-line"
                      style={{ width: "0%", height: 1 }}
                    />
                  </div>
                </Link>
                {/* <a
                  href="http://localhost:3000/shop"
                  className="navbar-menu-item-link w-inline-block"
                >
                  <div className="navbar-menu-item-inner">
                    <div>Shop</div>
                    <div
                      className="navbar-menut-item-line"
                      style={{ width: "0%", height: 1 }}
                    />
                  </div>
                </a> */}
              </nav>
              <div className="line-vertical hide-tablet" />
              <div
                data-node-type="commerce-cart-wrapper"
                id="w-node-_2b4034e9-f151-8b0d-9ca1-32395965180e-35c6660f"
                data-open-product=""
                data-wf-cart-type="rightSidebar"
                data-wf-cart-query="query Dynamo2 {
  database {
    id
    commerceOrder {
comment
extraItems {
  name
  pluginId
  pluginName
  price {
    value
    unit
    decimalValue
    string
  }
}
id
startedOn
statusFlags {
  hasDownloads
  hasSubscription
  isFreeOrder
  requiresShipping
}
subtotal {
  value
  unit
  decimalValue
  string
}
total {
  value
  unit
  decimalValue
  string
}
updatedOn
userItems {
  count
  id
  price {
    value
    unit
    decimalValue
    string
  }
  product {
    id
    cmsLocaleId
    f__draft_0ht
    f__archived_0ht
    f_name_
    f_sku_properties_3dr {
      id
      name
      enum {
        id
        name
        slug
      }
    }
  }
  rowTotal {
    value
    unit
    decimalValue
    string
  }
  sku {
    cmsLocaleId
    f__draft_0ht
    f__archived_0ht
    f_compare_at_price_7dr10dr {
      value
      unit
      decimalValue
      string
    }
    f_main_image_4dr {
      url
      file {
        size
        origFileName
        createdOn
        updatedOn
        mimeType
        width
        height
        variants {
          origFileName
          quality
          height
          width
          s3Url
          error
          size
        }
      }
      alt
    }
    f_sku_values_3dr {
      property {
        id
      }
      value {
        id
      }
    }
    id
  }
  subscriptionFrequency
  subscriptionInterval
  subscriptionTrial
}
userItemsCount
    }
  }
  site {
    id
    commerce {
businessAddress {
  country
}
defaultCountry
defaultCurrency
quickCheckoutEnabled
    }
  }
}"
                data-wf-page-link-href-prefix=""
                className="w-commerce-commercecartwrapper navbar-menu-cart"
              >
                <div
                  data-node-type="commerce-cart-container-wrapper"
                  style={{ display: "none" }}
                  className="w-commerce-commercecartcontainerwrapper w-commerce-commercecartcontainerwrapper--cartType-rightSidebar cart-wrapper"
                >
                  <div
                    role="dialog"
                    data-node-type="commerce-cart-container"
                    className="w-commerce-commercecartcontainer cart-container"
                  >
                    <div className="w-commerce-commercecartheader cart-header">
                      <h4 className="w-commerce-commercecartheading heading-h4 text-uppercase">
                        Cart
                      </h4>
                      <a
                        href="http://localhost:3000//#"
                        data-node-type="commerce-cart-close-link"
                        role="button"
                        aria-label="Close cart"
                        className="w-commerce-commercecartcloselink cart-close-button w-inline-block"
                      >
                        <div className="text-meta-small">Close</div>
                      </a>
                    </div>
                    <div className="w-commerce-commercecartformwrapper">
                      <form
                        data-node-type="commerce-cart-form"
                        style={{ display: "none" }}
                        className="w-commerce-commercecartform"
                      >
                        <div
                          className="w-commerce-commercecartlist cart-list"
                          data-wf-collection="database.commerceOrder.userItems"
                          data-wf-template-id="wf-template-2b4034e9-f151-8b0d-9ca1-32395965181b"
                        />
                        <div className="w-commerce-commercecartfooter cart-footer">
                          <div
                            aria-atomic="true"
                            aria-live="polite"
                            className="w-commerce-commercecartlineitem"
                          >
                            <div className="text-meta-large">Subtotal</div>
                            <div
                              data-wf-bindings="%5B%7B%22innerHTML%22%3A%7B%22type%22%3A%22CommercePrice%22%2C%22filter%22%3A%7B%22type%22%3A%22price%22%2C%22params%22%3A%5B%5D%7D%2C%22dataPath%22%3A%22database.commerceOrder.subtotal%22%7D%7D%5D"
                              className="w-commerce-commercecartordervalue text-meta-large"
                            />
                          </div>
                          <div className="cart-checkout-actions">
                            <div
                              data-node-type="commerce-cart-quick-checkout-actions"
                              style={{ display: "none" }}
                              className="web-payments"
                            >
                              <a
                                role="button"
                                tabIndex={0}
                                aria-label="Apple Pay"
                                aria-haspopup="dialog"
                                data-node-type="commerce-cart-apple-pay-button"
                                style={{
                                  backgroundImage:
                                    "-webkit-named-image(apple-pay-logo-white)",
                                  backgroundSize: "100% 50%",
                                  backgroundPosition: "50% 50%",
                                  backgroundRepeat: "no-repeat",
                                }}
                                className="w-commerce-commercecartapplepaybutton button primary"
                              >
                                <div />
                              </a>
                              <a
                                role="button"
                                tabIndex={0}
                                aria-haspopup="dialog"
                                data-node-type="commerce-cart-quick-checkout-button"
                                style={{ display: "none" }}
                                className="w-commerce-commercecartquickcheckoutbutton button-old-2 primary"
                              >
                                <svg
                                  className="w-commerce-commercequickcheckoutgoogleicon"
                                  xmlns="http://www.w3.org/2000/svg"
                                  xmlnsXlink="http://www.w3.org/1999/xlink"
                                  width={16}
                                  height={16}
                                  viewBox="0 0 16 16"
                                >
                                  <defs>
                                    <polygon
                                      id="google-mark-a"
                                      points="0 .329 3.494 .329 3.494 7.649 0 7.649"
                                    />
                                    <polygon
                                      id="google-mark-c"
                                      points=".894 0 13.169 0 13.169 6.443 .894 6.443"
                                    />
                                  </defs>
                                  <g fill="none" fillRule="evenodd">
                                    <path
                                      fill="#4285F4"
                                      d="M10.5967,12.0469 L10.5967,14.0649 L13.1167,14.0649 C14.6047,12.6759 15.4577,10.6209 15.4577,8.1779 C15.4577,7.6339 15.4137,7.0889 15.3257,6.5559 L7.8887,6.5559 L7.8887,9.6329 L12.1507,9.6329 C11.9767,10.6119 11.4147,11.4899 10.5967,12.0469"
                                    />
                                    <path
                                      fill="#34A853"
                                      d="M7.8887,16 C10.0137,16 11.8107,15.289 13.1147,14.067 C13.1147,14.066 13.1157,14.065 13.1167,14.064 L10.5967,12.047 C10.5877,12.053 10.5807,12.061 10.5727,12.067 C9.8607,12.556 8.9507,12.833 7.8887,12.833 C5.8577,12.833 4.1387,11.457 3.4937,9.605 L0.8747,9.605 L0.8747,11.648 C2.2197,14.319 4.9287,16 7.8887,16"
                                    />
                                    <g transform="translate(0 4)">
                                      <mask id="google-mark-b" fill="#fff">
                                        <use xlinkHref="#google-mark-a" />
                                      </mask>
                                      <path
                                        fill="#FBBC04"
                                        d="M3.4639,5.5337 C3.1369,4.5477 3.1359,3.4727 3.4609,2.4757 L3.4639,2.4777 C3.4679,2.4657 3.4749,2.4547 3.4789,2.4427 L3.4939,0.3287 L0.8939,0.3287 C0.8799,0.3577 0.8599,0.3827 0.8459,0.4117 C-0.2821,2.6667 -0.2821,5.3337 0.8459,7.5887 L0.8459,7.5997 C0.8549,7.6167 0.8659,7.6317 0.8749,7.6487 L3.4939,5.6057 C3.4849,5.5807 3.4729,5.5587 3.4639,5.5337"
                                        mask="url(#google-mark-b)"
                                      />
                                    </g>
                                    <mask id="google-mark-d" fill="#fff">
                                      <use xlinkHref="#google-mark-c" />
                                    </mask>
                                    <path
                                      fill="#EA4335"
                                      d="M0.894,4.3291 L3.478,6.4431 C4.113,4.5611 5.843,3.1671 7.889,3.1671 C9.018,3.1451 10.102,3.5781 10.912,4.3671 L13.169,2.0781 C11.733,0.7231 9.85,-0.0219 7.889,0.0001 C4.941,0.0001 2.245,1.6791 0.894,4.3291"
                                      mask="url(#google-mark-d)"
                                    />
                                  </g>
                                </svg>
                                <svg
                                  className="w-commerce-commercequickcheckoutmicrosofticon"
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={16}
                                  height={16}
                                  viewBox="0 0 16 16"
                                >
                                  <g fill="none" fillRule="evenodd">
                                    <polygon
                                      fill="#F05022"
                                      points="7 7 1 7 1 1 7 1"
                                    />
                                    <polygon
                                      fill="#7DB902"
                                      points="15 7 9 7 9 1 15 1"
                                    />
                                    <polygon
                                      fill="#00A4EE"
                                      points="7 15 1 15 1 9 7 9"
                                    />
                                    <polygon
                                      fill="#FFB700"
                                      points="15 15 9 15 9 9 15 9"
                                    />
                                  </g>
                                </svg>
                                <div>Pay with browser.</div>
                              </a>
                            </div>
                            <a
                              href="http://localhost:3000/checkout"
                              value="Continue to Checkout"
                              data-node-type="cart-checkout-button"
                              className="w-commerce-commercecartcheckoutbutton button primary large"
                              data-loading-text="Hang Tight..."
                            >
                              Continue to Checkout
                            </a>
                          </div>
                        </div>
                      </form>
                      <div className="w-commerce-commercecartemptystate">
                        <div aria-live="polite" aria-label="This cart is empty">
                          No items found.
                        </div>
                      </div>
                      <div
                        aria-live="assertive"
                        style={{ display: "none" }}
                        data-node-type="commerce-cart-error"
                        className="w-commerce-commercecarterrorstate"
                      >
                        <div
                          className="w-cart-error-msg"
                          data-w-cart-quantity-error="Product is not available in this quantity."
                          data-w-cart-general-error="Something went wrong when adding this item to the cart."
                          data-w-cart-checkout-error="Checkout is disabled on this site."
                          data-w-cart-cart_order_min-error="The order minimum was not met. Add more items to your cart to continue."
                          data-w-cart-subscription_error-error="Before you purchase, please use your email invite to verify your address so we can send order updates."
                        >
                          Product is not available in this quantity.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line-vertical show-tablet" />
              <div
                id="w-node-_9f610c21-b7d9-9af4-fb08-b3c3860d4005-35c6660f"
                data-w-id="9f610c21-b7d9-9af4-fb08-b3c3860d4005"
                className="mobile-menu-toggle"
              >
                <div
                  className="mobile-menu-toggle-line _01"
                  style={{
                    transform:
                      "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                />
                <div
                  className="mobile-menu-toggle-line _02"
                  style={{ width: "100%" }}
                />
                <div
                  className="mobile-menu-toggle-line _03"
                  style={{
                    transform:
                      "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                />
              </div>
              <div className="line-vertical hide-mobile-portrait" />
              <div
                id="w-node-_558c007e-88d6-0408-80a8-fe1f6bbe968b-35c6660f"
                className="navbar-right-button"
              >
                <a
                  href="http://localhost:3000/contact"
                  className="navbar-button w-inline-block"
                >
                  <div className="button-inner-text">START&nbsp;PROJECT</div>
                </a>
              </div>
            </div>
          </header>
          <div className="line" />
        </div>
      </div>
      <div
        className="mobile-menu"
        style={{
          display: "none",
          opacity: 0,
          transform:
            "translate3d(0px, 10px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="mobile-menu-wrapper">
          <div className="mobile-menu-nav">
            <a
              href="http://localhost:3000/projects"
              className="mobile-menu-nav-link w-inline-block"
            >
              <div className="mobile-menu-nav-text">Projects</div>
            </a>
            <div className="line" />
            <a
              href="http://localhost:3000/services"
              className="mobile-menu-nav-link w-inline-block"
            >
              <div className="mobile-menu-nav-text">Services</div>
            </a>
            <div className="line" />
            <a
              href="http://localhost:3000/about"
              className="mobile-menu-nav-link w-inline-block"
            >
              <div className="mobile-menu-nav-text">About</div>
            </a>
            <div className="line" />
            <a
              href="http://localhost:3000/shop"
              className="mobile-menu-nav-link w-inline-block"
            >
              <div className="mobile-menu-nav-text">Shop</div>
            </a>
            <div className="line" />
            <a
              href="http://localhost:3000/contact"
              className="mobile-menu-nav-link w-inline-block"
            >
              <div className="mobile-menu-nav-text">Contact</div>
            </a>
            <a
              href="http://localhost:3000/contact"
              className="button primary w-inline-block"
            >
              <div className="button-inner">
                <div
                  className="button-inner-text"
                  style={{
                    transform:
                      "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  Let's Talk
                </div>
                <div
                  className="button-inner-text-hover"
                  style={{
                    transform:
                      "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  Let's Talk
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar

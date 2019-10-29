import React, {Fragment,Component} from 'react';

import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';

import './style.scss';

class InsertCallLetter extends Component {
    render() {
        return(
            <Fragment>
                <Header />
                <div className="main-content">
                    <NavBar active="task" />
                    <div className="contentWrapper">
                        <Breadcrumb />
                        <div className="go-back">
                            <a href="#" onClick={this.handleBack}>
                                Back to Insert Call Letter
                            </a>
                        </div>
                        <div className="mainBox">
                            sdfsdfsdfsdf
                        </div>
                        <Footer />
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default InsertCallLetter;
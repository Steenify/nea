import React from 'react';
import Header from 'components/ui/header';
import NavBar from 'components/ui/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import './style.scss';

const TaskDetail = () => (
  <div className="task_detail__page">
    <Header />
    <div className="main-content">
      <NavBar />
      <div className="contentWrapper">
        <BreadCrumb />
        <div className="main-title">
          <h1>Identity Samples</h1>
        </div>
      </div>
    </div>
  </div>
);

export default TaskDetail;

import React, {Fragment} from 'react';
import { Button, Form, FormGroup, Label, Input, FormText } from 'reactstrap';

const AddInfo = () => {
  return(
    <Fragment>
      <div className="marginTop20 marginBottom60">
      <div class="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Elder residents</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} Yes
                    </Label>
                  </FormGroup>
                </div>
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} No
                    </Label>
                  </FormGroup>  
                </div>
              </div>  
            </div>
            <div className="col-md-5 col-lg-7">
              <div className="bold-text">Remarks</div>
              <div>
                <textarea className="remarksTextarea"></textarea>
              </div>
            </div>
          </div>
        </div>
        <div class="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Maid/ domestic helper</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} Yes
                    </Label>
                  </FormGroup>
                </div>
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} No
                    </Label>
                  </FormGroup>  
                </div>
              </div>  
            </div>
            <div className="col-md-5 col-lg-7">
              <div className="add-line-item">
                <a href="#" className="add-line--a"> 
                <span className="add-line-plus">+</span>
                <span className="add-line-text">Add Remarks</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Other occupants</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} Yes
                    </Label>
                  </FormGroup>
                </div>
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} No
                    </Label>
                  </FormGroup>  
                </div>
              </div>  
            </div>
            <div className="col-md-5 col-lg-7">
              <div className="add-line-item">
                <a href="#" className="add-line--a"> 
                <span className="add-line-plus">+</span>
                <span className="add-line-text">Add Remarks</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Person(s) with disabilities</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} Yes
                    </Label>
                  </FormGroup>
                </div>
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} No
                    </Label>
                  </FormGroup>  
                </div>
              </div>  
            </div>
            <div className="col-md-5 col-lg-7">
              <div className="add-line-item">
                <a href="#" className="add-line--a"> 
                <span className="add-line-plus">+</span>
                <span className="add-line-text">Add Remarks</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Hoarding issues</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} Yes
                    </Label>
                  </FormGroup>
                </div>
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} No
                    </Label>
                  </FormGroup>  
                </div>
              </div>  
            </div>
            <div className="col-md-5 col-lg-7">
              <div className="add-line-item">
                <a href="#" className="add-line--a"> 
                <span className="add-line-plus">+</span>
                <span className="add-line-text">Add Remarks</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Housekeeping issues</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} Yes
                    </Label>
                  </FormGroup>
                </div>
                <div className="col-md-5 col-lg-5 col-3">
                  <FormGroup check>
                    <Label check>
                      <Input type="radio" name="radio1" />{' '} No
                    </Label>
                  </FormGroup>  
                </div>
              </div>  
            </div>
            <div className="col-md-5 col-lg-7">
              <div className="add-line-item">
                <a href="#" className="add-line--a"> 
                <span className="add-line-plus">+</span>
                <span className="add-line-text">Add Remarks</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  )
}

export default AddInfo;
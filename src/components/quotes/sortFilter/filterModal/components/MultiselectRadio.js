import React, { useEffect, useState } from "react";
import iconClose from '../../../assets/images/Health-component-images/icon-close-co.svg'

const MultiselectRadio = (props) => {
    const[filterList, setFilterList] = useState();
    const[itemData, setItemData] = useState();

    useEffect(()=>{
    renderSubFilterType(props.data, 0);
    },[]);

    const renderSubFilterType = (item, index = 0, e = "") => {

        e && e.preventDefault();
        e && e.stopPropagation();

        if (item.values && item.values.length > 0) {
            setFilterList(item.values);
            setItemData(item);
        } 
       
    }

  const renderMultiSelectRadio = (item, data,index) => {
    const{filter,sort}= props

            let selectedValue = null;
            let prefillValObj;
            let dataValues = data?.values;
                filter && filter.length> 0 &&
                    filter.map((v, i) => {
                        if (v.filterSortMasterId == item.filterSortMasterId) {
                            prefillValObj = v
                        }
                    })
                if (prefillValObj && prefillValObj.values && prefillValObj.values.length && data && data.values && data.values.length) {
                    selectedValue = prefillValObj.values.find((prefillValObjValues)=>{
                        return prefillValObjValues.id == data.id;
                    });
                    if (selectedValue && selectedValue.values && selectedValue.values.length) {
                        dataValues = data?.values?.map((dataObj) => {
                          if (dataObj.id == selectedValue.values[0]) {
                            data.selectedName = dataObj.name;
                        }
                            return  {
                                ...dataObj,
                                isChecked: dataObj.id == selectedValue.values[0],
                            }
                        });
                    }
                }        
            
    return (<>
            <div className='co-payment-dropdown'>
              <div className='dropdown-items'>
                <input type="checkbox" name="co-payment-itmes" id={data.id + data.name} />
                <label htmlFor={data.id + data.name} className='label-htmlfor'>
                  <span className='label-placeholder'>{data.name}</span>
                    {data.selectedName ? <span className="drop-select-value">{data.selectedName}</span> : null}
                  <div className='label-arrow' />
                </label>
                <div className='dropdown-items-mn'>
                {dataValues && dataValues.length > 0 && dataValues.map((itemObj, id)=>{
                  return(

                    <div className='dropdown-mn-inner'>
                      <input type="radio" name={data.name} id={data.id + itemObj.name}
                      checked={itemObj.isChecked}
                       onChange={(e) =>onChange(e, item, itemObj, data)} />
                      <label htmlFor={data.id + itemObj.name} className='label-dropdown'>
                        <span className='co-pay-item-title'>{itemObj.name}</span>
                        <span className='circle-dots' />
                      </label>
                    </div>
                  )
                })}
                </div>
              </div>
            </div>
        </>

        )
    }

  const onChange =(e, item, value, data)=>{
    console.log("item",item);
    console.log("value",value);
    console.log("data",data);
    let filters = _.cloneDeep(props.filter);
        let tempObj = {
            values: []
        }, index;

        filters && filters.length > 0 && filters.map((v, i) => {
            if (v.filterSortMasterId == item.filterSortMasterId) {
                index = i;
                return tempObj = v
            }
        })

        tempObj["filterSortMasterId"] = item.filterSortMasterId;
            if (tempObj.values && tempObj.values.length > 0) {
                let parentIndex = tempObj.values.findIndex((parentCoPaymentObj, parentIndex)=> parentCoPaymentObj.id == data.id);
                if (parentIndex != -1) {
                    console.log(`onChange parentCoPayment2`, tempObj.values[parentIndex]);
                    tempObj.values.splice(parentIndex,1, {id: data.id, values: [value.id] });
                } else {
                    tempObj.values.push({id: data.id, values: [value.id] });

                }
            } else {
                tempObj.values.push({id: data.id, values: [value.id] });
            }

        if (filters[index] && filters[index]["filterSortMasterId"] ==
            item.filterSortMasterId) {
            filters.splice(index, 1);
        }
        if (tempObj.values.length > 0) {
            filters.push(tempObj);
        }
        console.log(`onChange filters2`, filters);
        props.updateFilters({
            'filter': filters
        });
  }
  

  const togglePopup = () => {
    props.toggleDropdown();
  };

  return (<>
          <div className='dialog-header-body flex v-align-center'>
            <span className='dialog-header-title'>{props.data.displayName}</span>
            <button type="button" className="close-button" onClick={togglePopup} >
              <img
                src={iconClose}
                alt="icon-close"
                width={10}
                height={10}
              />
            </button>
          </div>
          <div className={`dialog-main-body modal-${props.data.filterSortMasterId}`}>
            <div className="dialog-main-body-scroll">
            { filterList && filterList.map((item,i)=>{
                return(renderMultiSelectRadio(itemData,item,i))
              })}
            </div>
          </div>

        <div className="dialog-backdrop-close" onClick={togglePopup} />
  </>

  );
}
export default MultiselectRadio;

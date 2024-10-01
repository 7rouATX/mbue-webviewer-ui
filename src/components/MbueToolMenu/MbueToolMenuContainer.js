import React from 'react';
import FlyoutMenu from 'components/FlyoutMenu/FlyoutMenu';
import MbueToolMenu from './MbueToolMenu';

const MbueToolMenuContainer = ({ menuElement, buttonElement, toolGroupName }) => {

  return (
    <FlyoutMenu
      menu={menuElement}
      trigger={`${buttonElement  }_CONTAINER`} // This container tag allows the popup to be located underneath the button container (as opposed to under the carat)
    >
      <MbueToolMenu toolGroupName={toolGroupName} />
    </FlyoutMenu>
  );
};

export default MbueToolMenuContainer;
import React from 'react';
import FlyoutMenu from 'components/FlyoutMenu/FlyoutMenu';
import MbueToolMenu from './MbueToolMenu';

const MbueToolMenuContainer = ({ menuElement, buttonElement, toolGroupName }) => {

  return (
    <FlyoutMenu
      menu={menuElement}
      trigger={buttonElement + '_CONTAINER'}
    >
      <MbueToolMenu toolGroupName={toolGroupName} />
    </FlyoutMenu>
  );
};

export default MbueToolMenuContainer;

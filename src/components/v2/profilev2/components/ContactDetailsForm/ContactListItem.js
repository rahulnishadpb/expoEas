import React from 'react';
import MobileRow from './MobileRow';
import EmailRow from './EmailRow';
import SectionHeader from './SectionHeader';
import Separator from './Separator';
import AddButton from './AddButton';

const ContactListItem = ({
  item,
  mobileNumbersLength,
  emailsLength,
  onOpenPrimaryModal,
  onOpenDeleteModal,
  onOpenAddModal,
  styles,
}) => {
  switch (item.type) {
    case 'section-header':
      return <SectionHeader title={item.title} styles={styles} />;
    case 'mobile':
      return (
        <MobileRow
          mobile={item.data}
          index={item.index}
          mobileNumbersLength={mobileNumbersLength}
          onOpenPrimaryModal={onOpenPrimaryModal}
          onOpenDeleteModal={onOpenDeleteModal}
          styles={styles}
        />
      );
    case 'email':
      return (
        <EmailRow
          email={item.data}
          index={item.index}
          emailsLength={emailsLength}
          onOpenPrimaryModal={onOpenPrimaryModal}
          onOpenDeleteModal={onOpenDeleteModal}
          styles={styles}
        />
      );
    case 'separator':
      return <Separator styles={styles} />;
    case 'add-button':
      return (
        <AddButton
          action={item.action}
          onPress={onOpenAddModal}
          styles={styles}
        />
      );
    default:
      return null;
  }
};

export default React.memo(ContactListItem);


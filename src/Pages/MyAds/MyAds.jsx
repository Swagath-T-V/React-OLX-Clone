import React, { useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import Card from '../../Components/Card/Card';
import { ItemsContext } from '../../Components/Context/Item';
import { useUserAuth } from '../../Components/Context/Auth';
import Sell from '../Login/Sell';
import Login from '../Login/Login';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { fetchFromFireStore, fireStore } from '../../Firebase';
import { uploadToSupaBase } from '../../utils/upload-image';


const MySwal = withReactContent(Swal);


const MyAds = () => {
  const { items, setItems } = ItemsContext();
  const { user } = useUserAuth();
 
  const [openModal, setModal] = useState(false);
  const [openModalSell, setModalSell] = useState(false);
  const [editData, setEditData] = useState(null);


  const toggleModal = () => {
    setModal(!openModal);
  };

  const toggleModalSell = () => {
    setModalSell(!openModalSell);
  };

    const myItems = items?.filter((item) => item.userId === user?.uid) || [];

   const handleDelete = async (id) => {
    const result = await MySwal.fire({
      title: 'Are you sure?',
      text: 'You won’t be able to revert this!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });
    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(fireStore, 'products', id));
        setItems(items.filter(i => i.id !== id));
        MySwal.fire('Deleted!', 'Your ad has been deleted.', 'success');
      } catch {
        MySwal.fire('Error!', 'Something went wrong.', 'error');
      }
    }
  };

  const handleEdit = (item) => {
    setEditData(item);
    setModalSell(true);
  };
  const handleUpdate = async (updatedItem, newImageFile) => {
    try {
      let updatedFields = {
        title: updatedItem.title,
        category: updatedItem.category,
        price: updatedItem.price,
        description: updatedItem.description,
      };

      if (newImageFile) {
        const imageUrl = await uploadToSupaBase(newImageFile);
        updatedFields.imageUrl = imageUrl;
      }

      const itemRef = doc(fireStore, "products", updatedItem.id);
      await updateDoc(itemRef, updatedFields);

      const newItems = await fetchFromFireStore();
      setItems(newItems);
      MySwal.fire("Updated!", "Your ad has been updated.", "success");
    } catch (err) {
      console.error(err);
      MySwal.fire("Error!", "Failed to update item.", "error");
    }
  };


  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell} />
      <Login toggleModal={toggleModal} status={openModal} />
      <Sell status={openModalSell}
        toggleModalSell={() => {
        setEditData(null);
        setModalSell(false);
        }}
        setItems={setItems}
        editData={editData}
        onUpdate={handleUpdate} />

      <div className='pt-28'>
        <h1 className="text-2xl font-semibold px-6 text-[#002f34]">My Ads</h1>
        {myItems.length === 0 ? (
          <p className="text-center py-10 text-gray-500">You have not posted any ads yet.</p>
        ) : (
            <Card items={myItems} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
};

export default MyAds;

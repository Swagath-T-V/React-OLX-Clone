import { Modal, ModalBody } from "flowbite-react";
import { useEffect, useState } from "react";
import Input from "../../Components/Input/Input";
import { addDoc, collection } from "firebase/firestore";
import { fetchFromFireStore, fireStore } from "../../Firebase";
import { useUserAuth } from "../../Components/Context/Auth";
import fileUpload from "../../assets/fileUpload.svg";
import loading from "../../assets/loading.gif";
import { uploadToSupaBase } from "../../utils/upload-image";
import close from "../../assets/close.svg";
import { toast } from "react-hot-toast";

const Sell = ({ toggleModalSell, status, setItems, editData, onUpdate }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);
 
  const [errors, setErrors] = useState({});
  const auth = useUserAuth();

  useEffect(() => {
    if (editData) {
      setTitle(editData.title || "");
      setCategory(editData.category || "");
      setPrice(editData.price || "");
      setDescription(editData.description || "");
      setPreview(editData.imageUrl || "");
    } else {
      resetForm();
    }
  }, [editData]);

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setPrice("");
    setDescription("");
    setImage(null);
    setPreview("");
    setErrors({});
  };

  const handleImageUpload = (event) => {
    if (event.target.files) {
      setImage(event.target.files[0]);
      setPreview(URL.createObjectURL(event.target.files[0]));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!category.trim()) newErrors.category = "Category is required";
    if (!price.trim() || isNaN(price)) newErrors.price = "Valid price is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (!editData && !image) newErrors.image = "Image is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!auth?.user) {
      toast.error("Please login to continue");
      return;
    }

    if (!validateForm()) {
      toast.error("Please fix form errors");
      return;
    }

    setSubmitting(true);

    try {
      if (editData) {
        await onUpdate(
          { id: editData.id, title, category, price, description },
          image
        );
      } else {
        const imageUrl = await uploadToSupaBase(image);
        await addDoc(collection(fireStore, "products"), {
          title,
          category,
          price,
          description,
          imageUrl,
          userId: auth.user.uid,
          userName: auth.user.displayName || "Anonymous",
          createdAt: new Date().toISOString(),
        });
        toast.success("Item posted successfully!");
        const updated = await fetchFromFireStore();
        setItems(updated);
      }
        resetForm();
        toggleModalSell();
        } catch (err) {
        console.error("Submit Error:", err);
        toast.error("Something went wrong.");
        } finally {
        setSubmitting(false);
        }
    };

  return (
    <Modal
      theme={{
        content: {
          base: "relative w-full p-4 md:h-auto",
          inner: "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700",
        },
      }}onClick={toggleModalSell} show={status} className="bg-black" position={"center"} size="md" popup={true}>
      <ModalBody className="bg-white p-0 rounded-md" onClick={(event) => event.stopPropagation()}>
        <img onClick={() => { toggleModalSell(); resetForm(); }} className="w-6 absolute z-10 top-6 right-8 cursor-pointer" src={close} alt=""/>
        <div className="p-6 pl-8 pr-8 pb-8">
          <p className="font-bold text-lg mb-3">
            {editData ? "Edit Item" : "Sell Item"}
          </p>
          <form onSubmit={handleSubmit}>
            <Input setInput={setTitle} value={title} placeholder="Title" />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title}</p>
            )}

            <Input setInput={setCategory} value={category} placeholder="Category" />
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category}</p>
            )}

            <Input setInput={setPrice} value={price} placeholder="Price" />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price}</p>
            )}

            <Input setInput={setDescription} value={description} placeholder="Description" />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}

            <div className="pt-2 w-full relative">
              <div className="relative h-40 sm:h-60 w-full border-2 border-black border-solid rounded-md overflow-hidden">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 h-full w-full opacity-0 cursor-pointer z-10" />
                {!preview ? (
                  <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                    <img className="w-12" src={fileUpload} alt="Upload" />
                    <p className="text-center text-sm pt-2">
                      Click to upload images
                    </p>
                    <p className="text-center text-sm pt-2">SVG, PNG, JPG</p>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <img className="object-contain max-h-full" src={preview} alt="Preview" />
                  </div>
                )}
              </div>
              {errors.image && (
                <p className="text-red-500 text-sm pt-1">{errors.image}</p>
              )}
            </div>

            {submitting ? (
              <div className="w-full flex h-14 justify-center pt-4 pb-2">
                <img className="w-32 object-cover" src={loading} alt="" />
              </div>
            ) : (
              <div className="w-full pt-2">
                <button className="w-full p-3 rounded-lg text-white" style={{ backgroundColor: "#002f34" }} >
                  {editData ? "Update Item" : "Sell Item"}
                </button>
              </div>
            )}
          </form>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default Sell;
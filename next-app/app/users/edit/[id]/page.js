"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter, useParams } from "next/navigation";
import { getFetch, putFetch } from "@/components/utils/fetch";
import BackButton from "@/components/common/BackButton";
import { successAlert, errorAlert } from "@/components/utils/alert";

// validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  username: yup.string().required("Username is required"),
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: yup.string().required("Phone is required"),
  website: yup
    .string()
    .trim()
    .notRequired()
    .test(
      "valid-url",
      "Invalid URL",
      (value) =>
        !value || /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-]*)*$/.test(value)
    ),

  company: yup.object().shape({
    name: yup.string().required("Company name is required"),
  }),

  address: yup.object().shape({
    city: yup.string().required("City is required"),
  }),
});

export default function EditUser() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [user, setUser] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    async function fetchUser() {
      const data = await getFetch(`/users/${id}`);
      setUser(data);
      reset(data);
    }
    fetchUser();
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
      await putFetch(`/users/${id}`, data);
      await successAlert("Updated", "User updated successfully");
      router.push("/users");
    } catch (error) {
      errorAlert("Error", error.message);
    }
  };

  return (
    <>
      <div className="col-12">
        <BackButton />
      </div>
      <div className="col-12">
        <h2 className="my-3">Edit User :</h2>
      </div>
      <div className="col-md-8">
        <form className="col-12 mt-3" onSubmit={handleSubmit(onSubmit)}>
          {/* Simple fields */}
          {[
            { name: "name", label: "Name" },
            { name: "username", label: "Username" },
            { name: "email", label: "Email" },
            { name: "phone", label: "Phone" },
            { name: "website", label: "Website" },
          ].map((field) => (
            <div className="mb-3" key={field.name}>
              <label className="form-label">{field.label}</label>
              <input
                className={`form-control ${
                  errors[field.name] ? "is-invalid" : ""
                }`}
                {...register(field.name)}
              />
              {errors[field.name] && (
                <div className="invalid-feedback">
                  {errors[field.name].message}
                </div>
              )}
            </div>
          ))}

          {/* Company name */}
          <div className="mb-3">
            <label className="form-label">Company</label>
            <input
              className={`form-control ${
                errors.company?.name ? "is-invalid" : ""
              }`}
              {...register("company.name")}
            />
            {errors.company?.name && (
              <div className="invalid-feedback">
                {errors.company.name.message}
              </div>
            )}
          </div>

          {/* City */}
          <div className="mb-3">
            <label className="form-label">City</label>
            <input
              className={`form-control ${
                errors.address?.city ? "is-invalid" : ""
              }`}
              {...register("address.city")}
            />
            {errors.address?.city && (
              <div className="invalid-feedback">
                {errors.address.city.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-dark mt-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
    </>
  );
}

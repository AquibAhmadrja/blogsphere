import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import UploadLoader from "../Loader/UploadLoader";

export default function PostForm({ post }) {
    const [uploading, setUploading] = React.useState(false);
    const [progress, setProgress] = React.useState(0);
    const [message, setMessage] = React.useState("");
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {
    try {
        setUploading(true);
        setProgress(10);
        setMessage("Preparing...");

        if (post) {
            setProgress(35);
            setMessage("Uploading image...");

            const file = data.image[0]
                ? await appwriteService.uploadFile(data.image[0])
                : null;

            if (file) {
                await appwriteService.deleteFile(post.featuredImage);
            }

            setProgress(75);
            setMessage("Updating post...");

            const dbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : post.featuredImage,
            });

            if (dbPost) {
                setProgress(100);
                setMessage("Post Updated Successfully!");

                await new Promise((resolve) => setTimeout(resolve, 700));

                navigate(`/post/${dbPost.$id}`);
            }
        } else {
            setProgress(35);
            setMessage("Uploading image...");

            const file = await appwriteService.uploadFile(data.image[0]);

            if (!file) {
                throw new Error("Image upload failed");
            }

            setProgress(75);
            setMessage("Publishing post...");

            data.featuredImage = file.$id;

            const dbPost = await appwriteService.createPost({
                ...data,
                userId: userData.$id,
            });

            if (dbPost) {
                setProgress(100);
                setMessage("Post Published Successfully!");

                await new Promise((resolve) => setTimeout(resolve, 700));

                navigate(`/post/${dbPost.$id}`);
            }
        }
    } catch (error) {
        console.log(error);
        alert("Something went wrong while publishing the post.");
    } finally {
        setUploading(false);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <>
        {uploading && (
            <UploadLoader
                progress={progress}
                message={message}
            />
        )}
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFileView(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" disabled={uploading}
                bgColor={post ? "bg-green-500" : undefined}
                className="w-full disabled:opacity-60 disabled:cursor-not-allowed">
                    {uploading
                        ? "Publishing..."
                        : post
                        ? "Update"
                        : "Submit"}
                </Button>
            </div>
        </form>
        </>
    );
}
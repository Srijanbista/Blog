"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Post } from "@/types/post";

const postSchema = Yup.object({
  title: Yup.string().min(4, "At least 4 characters").required("Title is required"),
  body: Yup.string().min(10, "At least 10 characters").required("Content is required"),
  tags: Yup.string().optional(),
});

type PostFormProps = {
  initialPost?: Post;
  onSubmit: (values: { title: string; body: string; tags?: string[] }) => Promise<void>;
  submitting?: boolean;
};

export const PostForm = ({ initialPost, submitting, onSubmit }: PostFormProps) => {
  return (
    <Formik
      initialValues={{
        title: initialPost?.title ?? "",
        body: initialPost?.body ?? "",
        tags: initialPost?.tags?.join(", ") ?? "",
      }}
      enableReinitialize
      validationSchema={postSchema}
      onSubmit={async (values, helpers) => {
        const parsedTags = values.tags
          ? values.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [];
        try {
          await onSubmit({ title: values.title, body: values.body, tags: parsedTags });
        } finally {
          helpers.setSubmitting(false);
        }
      }}
    >
      {({ values, handleChange, touched, errors }) => (
        <Form className="space-y-4">
          <Input
            name="title"
            label="Title"
            placeholder="A day in the life..."
            value={values.title}
            onChange={handleChange}
            error={touched.title ? errors.title : undefined}
          />
          <TextArea
            name="body"
            label="Content"
            placeholder="Write your story..."
            value={values.body}
            onChange={handleChange}
            error={touched.body ? errors.body : undefined}
            rows={8}
          />
          <Input
            name="tags"
            label="Tags"
            placeholder="travel, tech, design"
            value={values.tags}
            onChange={handleChange}
            error={touched.tags ? errors.tags : undefined}
          />
          <Button type="submit" loading={submitting}>
            {initialPost ? "Update Post" : "Publish Post"}
          </Button>
        </Form>
      )}
    </Formik>
  );
};


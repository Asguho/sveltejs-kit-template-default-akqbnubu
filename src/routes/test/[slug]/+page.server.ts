export const load = async ({ params, locals }) => {
  return { next: parseInt(params.slug) + 1 };
};

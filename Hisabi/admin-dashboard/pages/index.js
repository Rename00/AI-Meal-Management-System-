export default function Index() {
  return null;
}

export async function getServerSideProps(context) {
  return {
    redirect: {
      destination: '/dashboard',
      permanent: false,
    },
  };
}

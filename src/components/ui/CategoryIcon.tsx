import { Flex, Icon } from '@chakra-ui/react';
import { getCategoryStyle } from '../../constants/categoryColors';

interface CategoryIconProps {
  category: string;
  size?: number;
}

const CategoryIcon = ({ category, size = 10 }: CategoryIconProps) => {
  const style = getCategoryStyle(category);
  return (
    <Flex
      boxSize={size}
      flexShrink={0}
      align="center"
      justify="center"
      borderRadius="12px"
      bg={style.background}
      color={style.text}
      aria-hidden
    >
      <Icon as={style.icon} boxSize={`${size * 1.8}px`} strokeWidth={2.2} />
    </Flex>
  );
};

export default CategoryIcon;

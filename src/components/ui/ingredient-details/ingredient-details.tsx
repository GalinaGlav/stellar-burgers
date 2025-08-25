import { FC, memo } from 'react';
import styles from './ingredient-details.module.css';
import { IngredientDetailsUIProps } from './type';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';

export const IngredientDetailsUI: FC<IngredientDetailsUIProps> = memo(
  ({ ingredientData }) => {
    const { name, image_large, calories, proteins, fat, carbohydrates } =
      ingredientData;
    const location = useLocation();
    const isModal = !!location.state?.background;

    return (
      <div
        className={
          isModal ? styles.content : clsx(styles.content, styles.content_page)
        }
      >
        {!isModal && (
          <h1 className='text text_type_main-large mt-2 mb-4'>
            Детали ингредиента
          </h1>
        )}
        <img
          className={styles.img}
          alt='изображение ингредиента.'
          src={image_large}
        />
        <h3
          className='text text_type_main-medium mt-2 mb-4'
          data-cy='modal-name-ingredient'
        >
          {name}
        </h3>
        <ul className={`${styles.nutritional_values} text_type_main-default`}>
          <li className={styles.nutritional_value}>
            <p className={`text mb-2 ${styles.text}`}>Калории, ккал</p>
            <p
              className={`text text_type_digits-default`}
              data-cy='calories-testing'
            >
              {calories}
            </p>
          </li>
          <li className={styles.nutritional_value}>
            <p className={`text mb-2 ${styles.text}`}>Белки, г</p>
            <p
              className={`text text_type_digits-default`}
              data-cy='proteins-testing'
            >
              {proteins}
            </p>
          </li>
          <li className={styles.nutritional_value}>
            <p className={`text mb-2 ${styles.text}`}>Жиры, г</p>
            <p
              className={`text text_type_digits-default`}
              data-cy='fat-testing'
            >
              {fat}
            </p>
          </li>
          <li className={styles.nutritional_value}>
            <p className={`text mb-2 ${styles.text}`}>Углеводы, г</p>
            <p
              className={`text text_type_digits-default`}
              data-cy='carbohydrates-testing'
            >
              {carbohydrates}
            </p>
          </li>
        </ul>
      </div>
    );
  }
);
